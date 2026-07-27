from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_feed_view, name='home'),
    path('post/create/', views.create_post_view, name='create_post'),
    path('post/<int:pk>/', views.post_detail_view, name='post_detail'),
    path('post/<int:pk>/edit/', views.edit_post_view, name='edit_post'),
    path('post/<int:pk>/delete/', views.delete_post_view, name='delete_post'),
    path('post/<int:pk>/like/', views.toggle_like_view, name='toggle_like'),
    path('post/<int:pk>/save/', views.toggle_save_view, name='toggle_save'),
    path('post/<int:pk>/comment/', views.add_comment_view, name='add_comment'),
    path('comment/<int:pk>/delete/', views.delete_comment_view, name='delete_comment'),
    path('search/', views.search_view, name='search'),
]
