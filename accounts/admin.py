from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Follow

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['username', 'email', 'first_name', 'last_name', 'is_email_verified', 'is_staff', 'created_at']
    fieldsets = UserAdmin.fieldsets + (
        ('Social Details', {'fields': ('bio', 'profile_pic', 'website', 'is_private', 'is_email_verified')}),
    )

admin.site.register(User, CustomUserAdmin)
admin.site.register(Follow)
