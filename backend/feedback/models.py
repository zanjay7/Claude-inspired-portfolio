from django.db import models

AVATARS = ["crab", "cat", "ghost", "robot", "alien", "heart", "star", "pumpkin"]

class Feedback(models.Model):
    name = models.CharField(max_length=30)
    message = models.CharField(max_length=280)
    avatar = models.CharField(max_length=10, choices=[(a, a) for a in AVATARS], default="crab")
    created_at = models.DateTimeField(auto_now_add=True)