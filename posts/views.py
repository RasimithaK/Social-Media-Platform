from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.contrib import messages
from django.db.models import Q
from .models import Post, Like, Comment, SavedPost
from .forms import PostForm, CommentForm
from accounts.models import User, Follow
from notifications.models import Notification

@login_required
def home_feed_view(request):
    # Posts from users the current user follows + user's own posts
    following_users = Follow.objects.filter(follower=request.user).values_list('following', flat=True)
    posts = Post.objects.filter(
        Q(author__in=following_users) | Q(author=request.user)
    ).distinct().order_by('-created_at')

    # If post count is small, load latest public posts for rich feed
    if posts.count() < 5:
        posts = Post.objects.all().order_by('-created_at')

    # Suggested users to follow
    suggested_users = User.objects.exclude(id=request.user.id).exclude(id__in=following_users)[:5]

    liked_post_ids = set(Like.objects.filter(user=request.user, post__in=posts).values_list('post_id', flat=True))
    saved_post_ids = set(SavedPost.objects.filter(user=request.user, post__in=posts).values_list('post_id', flat=True))

    comment_form = CommentForm()

    context = {
        'posts': posts,
        'suggested_users': suggested_users,
        'liked_post_ids': liked_post_ids,
        'saved_post_ids': saved_post_ids,
        'comment_form': comment_form,
    }
    return render(request, 'posts/feed.html', context)

@login_required
def create_post_view(request):
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES)
        if form.is_valid():
            post = form.save(commit=False)
            post.author = request.user
            post.save()
            messages.success(request, 'Post published successfully!')
            return redirect('home')
    else:
        form = PostForm()
    return render(request, 'posts/create_post.html', {'form': form})

@login_required
def post_detail_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    is_liked = Like.objects.filter(user=request.user, post=post).exists()
    is_saved = SavedPost.objects.filter(user=request.user, post=post).exists()
    comments = post.comments.all()
    comment_form = CommentForm()

    context = {
        'post': post,
        'is_liked': is_liked,
        'is_saved': is_saved,
        'comments': comments,
        'comment_form': comment_form,
    }
    return render(request, 'posts/post_detail.html', context)

@login_required
def edit_post_view(request, pk):
    post = get_object_or_404(Post, pk=pk, author=request.user)
    if request.method == 'POST':
        form = PostForm(request.POST, request.FILES, instance=post)
        if form.is_valid():
            form.save()
            messages.success(request, 'Post updated successfully!')
            return redirect('post_detail', pk=post.pk)
    else:
        form = PostForm(instance=post)
    return render(request, 'posts/edit_post.html', {'form': form, 'post': post})

@login_required
def delete_post_view(request, pk):
    post = get_object_or_404(Post, pk=pk, author=request.user)
    if request.method == 'POST':
        post.delete()
        messages.success(request, 'Post deleted.')
        return redirect('home')
    return render(request, 'posts/delete_post_confirm.html', {'post': post})

@login_required
def toggle_like_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    like_obj = Like.objects.filter(user=request.user, post=post).first()
    
    if like_obj:
        like_obj.delete()
        liked = False
    else:
        Like.objects.create(user=request.user, post=post)
        liked = True
        # Notification to author
        if post.author != request.user:
            Notification.objects.create(
                sender=request.user,
                recipient=post.author,
                post=post,
                notification_type='like'
            )

    return JsonResponse({
        'liked': liked,
        'likes_count': post.likes_count
    })

@login_required
def toggle_save_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    saved_obj = SavedPost.objects.filter(user=request.user, post=post).first()
    
    if saved_obj:
        saved_obj.delete()
        saved = False
    else:
        SavedPost.objects.create(user=request.user, post=post)
        saved = True

    return JsonResponse({'saved': saved})

@login_required
def add_comment_view(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == 'POST':
        form = CommentForm(request.POST)
        if form.is_valid():
            comment = form.save(commit=False)
            comment.author = request.user
            comment.post = post
            comment.save()

            if post.author != request.user:
                Notification.objects.create(
                    sender=request.user,
                    recipient=post.author,
                    post=post,
                    comment=comment,
                    notification_type='comment'
                )

            if request.headers.get('x-requested-with') == 'XMLHttpRequest':
                return JsonResponse({
                    'status': 'ok',
                    'comment_id': comment.id,
                    'author': comment.author.username,
                    'text': comment.text,
                    'comments_count': post.comments_count
                })
            messages.success(request, 'Comment added!')
    return redirect('post_detail', pk=pk)

@login_required
def delete_comment_view(request, pk):
    comment = get_object_or_404(Comment, pk=pk)
    if comment.author == request.user or comment.post.author == request.user:
        post_pk = comment.post.pk
        comment.delete()
        if request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse({'status': 'deleted'})
        messages.success(request, 'Comment deleted.')
        return redirect('post_detail', pk=post_pk)
    return JsonResponse({'error': 'Permission denied'}, status=403)

@login_required
def search_view(request):
    query = request.GET.get('q', '').strip()
    users = []
    posts = []
    if query:
        users = User.objects.filter(
            Q(username__icontains=query) | Q(first_name__icontains=query) | Q(last_name__icontains=query)
        )[:10]
        posts = Post.objects.filter(
            Q(caption__icontains=query) | Q(location__icontains=query)
        )[:10]

    return render(request, 'posts/search.html', {
        'query': query,
        'users': users,
        'posts': posts
    })
