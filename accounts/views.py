import uuid
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from django.http import JsonResponse
from .models import User, Follow
from .forms import UserRegistrationForm, UserLoginForm, EditProfileForm, ForgotPasswordForm

def register_view(request):
    if request.user.is_authenticated:
        return redirect('home')
    if request.method == 'POST':
        form = UserRegistrationForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.verification_token = str(uuid.uuid4())
            user.save()
            
            # Simulate sending verification email
            send_mail(
                'Verify your SocialGram Account',
                f'Hello {user.username}, please verify your email using this token: {user.verification_token}',
                settings.DEFAULT_FROM_EMAIL if hasattr(settings, 'DEFAULT_FROM_EMAIL') else 'noreply@socialgram.com',
                [user.email],
                fail_silently=True,
            )
            messages.success(request, 'Account created! Please verify your email or log in.')
            return redirect('login')
    else:
        form = UserRegistrationForm()
    return render(request, 'accounts/register.html', {'form': form})

def login_view(request):
    if request.user.is_authenticated:
        return redirect('home')
    if request.method == 'POST':
        form = UserLoginForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, f'Welcome back @{user.username}!')
                return redirect('home')
        messages.error(request, 'Invalid username or password.')
    else:
        form = UserLoginForm()
    return render(request, 'accounts/login.html', {'form': form})

@login_required
def logout_view(request):
    logout(request)
    messages.info(request, 'Logged out successfully.')
    return redirect('login')

def forgot_password_view(request):
    if request.method == 'POST':
        form = ForgotPasswordForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            user = User.objects.filter(email=email).first()
            if user:
                token = str(uuid.uuid4())
                messages.success(request, f'Password reset link sent to {email}. (Token: {token})')
            else:
                messages.error(request, 'No user found with that email.')
            return redirect('login')
    else:
        form = ForgotPasswordForm()
    return render(request, 'accounts/forgot_password.html', {'form': form})

def verify_email_view(request, token):
    user = User.objects.filter(verification_token=token).first()
    if user:
        user.is_email_verified = True
        user.verification_token = None
        user.save()
        messages.success(request, 'Email verified successfully! You can now log in.')
    else:
        messages.error(request, 'Invalid or expired verification token.')
    return redirect('login')

@login_required
def profile_view(request, username):
    profile_user = get_object_or_404(User, username=username)
    is_following = Follow.objects.filter(follower=request.user, following=profile_user).exists()
    posts = profile_user.posts.all().order_by('-created_at')
    
    context = {
        'profile_user': profile_user,
        'is_following': is_following,
        'posts': posts,
        'posts_count': posts.count(),
        'followers_count': profile_user.followers.count(),
        'following_count': profile_user.following.count(),
    }
    return render(request, 'accounts/profile.html', context)

@login_required
def edit_profile_view(request):
    if request.method == 'POST':
        form = EditProfileForm(request.POST, request.FILES, instance=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, 'Profile updated successfully!')
            return redirect('profile', username=request.user.username)
    else:
        form = EditProfileForm(instance=request.user)
    return render(request, 'accounts/edit_profile.html', {'form': form})

@login_required
def toggle_follow_view(request, username):
    target_user = get_object_or_404(User, username=username)
    if target_user == request.user:
        return JsonResponse({'error': 'Cannot follow yourself'}, status=400)
    
    follow_obj = Follow.objects.filter(follower=request.user, following=target_user).first()
    if follow_obj:
        follow_obj.delete()
        is_following = False
    else:
        Follow.objects.create(follower=request.user, following=target_user)
        is_following = True
        # Create notification
        from notifications.models import Notification
        Notification.objects.create(
            sender=request.user,
            recipient=target_user,
            notification_type='follow'
        )
        
    return JsonResponse({
        'is_following': is_following,
        'followers_count': target_user.followers.count()
    })

@login_required
def followers_list_view(request, username):
    profile_user = get_object_or_404(User, username=username)
    followers = [f.follower for f in profile_user.followers.all()]
    return render(request, 'accounts/user_list.html', {'title': 'Followers', 'users': followers})

@login_required
def following_list_view(request, username):
    profile_user = get_object_or_404(User, username=username)
    following = [f.following for f in profile_user.following.all()]
    return render(request, 'accounts/user_list.html', {'title': 'Following', 'users': following})
