from django.contrib import admin
from .models import Post, Like, Comment, SavedPost

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['id', 'author', 'caption', 'created_at', 'likes_count', 'comments_count']
    search_fields = ['caption', 'author__username', 'location']
    list_filter = ['created_at']

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['id', 'post', 'author', 'text', 'created_at']
    search_fields = ['text', 'author__username']

admin.site.register(Like)
admin.site.register(SavedPost)
