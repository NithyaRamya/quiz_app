from django.db import models
from django.contrib.auth.models import User

# class Course(models.Model):
#     name = models.CharField(max_length=100)
#     time_limit = models.IntegerField(help_text="Time in minutes")

# class Question(models.Model):
#     course = models.ForeignKey(Course, on_delete=models.CASCADE)
#     text = models.TextField()
#     option_a = models.CharField(max_length=255)
#     option_b = models.CharField(max_length=255)
#     option_c = models.CharField(max_length=255)
#     option_d = models.CharField(max_length=255)
#     correct_answer = models.CharField(max_length=1)  # A, B, C, D
from django.db import models

class Course(models.Model):
    name = models.CharField(max_length=100)
    time_limit = models.IntegerField(help_text="Time limit in minutes")

    def __str__(self):
        return self.name

class Question(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    text = models.CharField(max_length=255)
    option_a = models.CharField(max_length=100)
    option_b = models.CharField(max_length=100)
    option_c = models.CharField(max_length=100)
    option_d = models.CharField(max_length=100)
    correct_answer = models.CharField(max_length=1, choices=[('A','A'),('B','B'),('C','C'),('D','D')])

    def __str__(self):
        return self.text

class Result(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    score = models.IntegerField()
    date_taken = models.DateTimeField(auto_now_add=True)
