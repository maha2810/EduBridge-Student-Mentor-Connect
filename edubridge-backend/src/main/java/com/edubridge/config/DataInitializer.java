package com.edubridge.config;

import com.edubridge.entity.*;
import com.edubridge.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentProfileRepository;

    @Autowired
    private MentorProfileRepository mentorProfileRepository;

    @Autowired
    private MentorshipRequestRepository requestRepository;

    @Autowired
    private MessageRepository messageRepository;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            System.out.println(">>> Database already initialized. Skipping seed data.");
            return;
        }

        System.out.println(">>> Initializing Seed Data for EduBridge Platform...");

        // 1. Create Admin
        User admin = new User("System Admin", "admin@edubridge.com", "admin123", Role.ADMIN);
        userRepository.save(admin);

        // 2. Create Mentors
        User mentor1User = new User("Dr. John Doe", "john.doe@tech.com", "mentor123", Role.MENTOR);
        userRepository.save(mentor1User);
        MentorProfile m1 = new MentorProfile(
                mentor1User,
                "Senior AI Architect",
                "Google",
                10,
                "AI/ML, Python, System Design, Cloud Architecture",
                "Passionate about guiding students into artificial intelligence research, machine learning algorithms, and scalable cloud systems.",
                "Saturdays 10:00 AM - 12:00 PM"
        );
        mentorProfileRepository.save(m1);

        User mentor2User = new User("Sarah Smith", "sarah.smith@code.com", "mentor123", Role.MENTOR);
        userRepository.save(mentor2User);
        MentorProfile m2 = new MentorProfile(
                mentor2User,
                "Lead Fullstack Engineer",
                "Microsoft",
                7,
                "Java, Spring Boot, React, Microservices, SQL",
                "Helping tech students master enterprise fullstack development, backend REST APIs, and modern frontend frameworks.",
                "Mon & Wed 6:00 PM - 8:00 PM"
        );
        mentorProfileRepository.save(m2);

        User mentor3User = new User("Alex Rivera", "alex.rivera@cyber.org", "mentor123", Role.MENTOR);
        userRepository.save(mentor3User);
        MentorProfile m3 = new MentorProfile(
                mentor3User,
                "Cybersecurity Specialist",
                "Cisco",
                5,
                "Ethical Hacking, Network Security, Python, Cryptography",
                "Dedicated to mentoring future cybersecurity experts, security analysts, and ethical penetration testers.",
                "Sundays 3:00 PM - 5:00 PM"
        );
        mentorProfileRepository.save(m3);

        // 3. Create Students
        User student1User = new User("Rahul Kumar", "rahul.kumar@student.edu", "student123", Role.STUDENT);
        userRepository.save(student1User);
        StudentProfile s1 = new StudentProfile(
                student1User,
                "Computer Science",
                "3rd Year",
                "Aspiring fullstack software developer looking for career guidance and backend development mentorship.",
                "Software Engineering, Spring Boot, React, Cloud"
        );
        studentProfileRepository.save(s1);

        User student2User = new User("Priya Sharma", "priya.sharma@student.edu", "student123", Role.STUDENT);
        userRepository.save(student2User);
        StudentProfile s2 = new StudentProfile(
                student2User,
                "Information Technology",
                "Final Year",
                "Final year engineering student eager to work on real-world machine learning and data science projects.",
                "AI/ML, Python Data Science, Deep Learning"
        );
        studentProfileRepository.save(s2);

        User student3User = new User("David Chen", "david.chen@student.edu", "student123", Role.STUDENT);
        userRepository.save(student3User);
        StudentProfile s3 = new StudentProfile(
                student3User,
                "Cyber Security",
                "2nd Year",
                "Second year student passionate about network defense, ethical hacking, and secure code practices.",
                "Ethical Hacking, Linux Systems, Security"
        );
        studentProfileRepository.save(s3);

        // 4. Create Sample Requests
        MentorshipRequest req1 = new MentorshipRequest(student1User, mentor2User, "Hi Sarah, I would love your guidance on mastering Spring Boot & React architecture for my upcoming campus placements!");
        req1.setStatus(RequestStatus.ACCEPTED);
        requestRepository.save(req1);

        MentorshipRequest req2 = new MentorshipRequest(student2User, mentor1User, "Dear Dr. Doe, I am seeking mentorship for my final year AI capstone research project.");
        req2.setStatus(RequestStatus.PENDING);
        requestRepository.save(req2);

        MentorshipRequest req3 = new MentorshipRequest(student3User, mentor3User, "Hi Alex, I am interested in building a clear career roadmap in Cybersecurity.");
        req3.setStatus(RequestStatus.ACCEPTED);
        requestRepository.save(req3);

        // 5. Create Sample Messages
        Message msg1 = new Message(student1User, mentor2User, "Hello Sarah! Thank you so much for accepting my mentorship request.");
        messageRepository.save(msg1);

        Message msg2 = new Message(mentor2User, student1User, "Hi Rahul! Happy to connect. Let's schedule our first session this Wednesday at 6 PM.");
        messageRepository.save(msg2);

        System.out.println(">>> Seed Data Successfully Created!");
    }
}
