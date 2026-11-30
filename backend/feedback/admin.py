from django.contrib import admin
from .models import Feedback

@admin.action(description="Approve selected feedback")
def approve(modeladmin, request, queryset):
    queryset.update(is_approved=True)

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("name", "relation", "rating", "is_approved", "created_at")
    list_filter = ("is_approved", "relation")
    actions = [approve]