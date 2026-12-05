from django.db import models

# Create your models here.

class Student(models.Model):
    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Inactive', 'Inactive'),
    ]

    student_id = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, default='')
    course = models.CharField(max_length=80, default='B.Sc CS')
    department = models.CharField(max_length=80, default='Computer Science')
    year = models.CharField(max_length=50, default='1st year')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Active')
    profile_image = models.ImageField(upload_to='profile_images/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['id']

    def __str__(self):
        return f"{self.student_id} - {self.name}"


class Course(models.Model):
    name = models.CharField(max_length=80, unique=True)
    description = models.CharField(max_length=200, blank=True, default='')

    class Meta:
        ordering = ['id']

    def __str__(self):
        return self.name


class Attendance(models.Model):
    student_name = models.CharField(max_length=120)
    course = models.CharField(max_length=80, default='')
    month = models.CharField(max_length=30, default='')
    status = models.CharField(max_length=20, default='')

    class Meta:
        ordering = ['id']


class Mark(models.Model):
    student_name = models.CharField(max_length=120)
    course = models.CharField(max_length=80, default='B.Sc CS')
    semester = models.CharField(max_length=30, default='Semester 1')
    marks = models.IntegerField(default=0)
    grade = models.CharField(max_length=10, default='A')

    class Meta:
        ordering = ['id']
        