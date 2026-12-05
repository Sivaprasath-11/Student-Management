from rest_framework import serializers
from .models import Student, Course, Attendance, Mark


class StudentSerializer(serializers.ModelSerializer):
    profile_image_url = serializers.SerializerMethodField()

    class Meta:
        model = Student
        fields = [
            'id', 'student_id', 'name', 'email', 'phone',
            'course', 'department', 'year', 'status',
            'profile_image', 'profile_image_url', 'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'profile_image_url']

    def get_profile_image_url(self, obj):
        try:
            if obj.profile_image:
                request = self.context.get('request')
                if request:
                    return request.build_absolute_uri(obj.profile_image.url)
                return obj.profile_image.url
        except Exception:
            return None
        return None


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = '__all__'


class AttendanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attendance
        fields = '__all__'


class MarkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mark
        fields = '__all__'
        