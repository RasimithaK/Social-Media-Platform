from django import forms
from .models import Post, Comment

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['image', 'caption', 'location']
        widgets = {
            'caption': forms.Textarea(attrs={'rows': 3, 'class': 'form-control', 'placeholder': 'Write a caption...'}),
            'location': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Add location (optional)'}),
        }

class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ['text']
        widgets = {
            'text': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Add a comment...', 'autocomplete': 'off'}),
        }
