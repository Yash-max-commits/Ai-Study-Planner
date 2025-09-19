// src/screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable'; // Import react-native-animatable

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const features = [
    {
      icon: 'psychology',
      iconLibrary: MaterialIcons,
      title: 'AI-Powered Planning',
      description: 'Smart algorithms create personalized study schedules based on your learning patterns and goals.',
    },
    {
      icon: 'calendar-outline',
      iconLibrary: Ionicons,
      title: 'Smart Scheduling',
      description: 'Automatically organize your study sessions with optimal timing for maximum retention.',
    },
    {
      icon: 'bar-chart-outline',
      iconLibrary: Ionicons,
      title: 'Progress Tracking',
      description: 'Monitor your learning journey with detailed analytics and performance insights.',
    },
    {
      icon: 'book-open',
      iconLibrary: Feather,
      title: 'Study Materials',
      description: 'Organize and access all your learning resources in one centralized location.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Medical Student',
      text: 'This app transformed how I study. My grades improved by 25% in just one semester!',
      rating: 5,
    },
    {
      name: 'Alex Rodriguez',
      role: 'Engineering Student',
      text: 'The AI recommendations are spot-on. It knows exactly when I need to review topics.',
      rating: 5,
    },
    {
      name: 'Emily Johnson',
      role: 'MBA Candidate',
      text: 'Finally, a study planner that adapts to my busy schedule. Absolutely game-changing!',
      rating: 5,
    },
  ];

  const IconComponent = ({ iconLibrary: IconLib, name, size, color }) => (
    <IconLib name={name} size={size} color={color} />
  );

  const FeatureCard = ({ feature, index }) => (
    <Animatable.View
      animation="fadeInUp"
      delay={index * 100}
      duration={600}
      style={styles.featureCard}
    >
      <View style={styles.featureIconContainer}>
        <IconComponent
          iconLibrary={feature.iconLibrary}
          name={feature.icon}
          size={32}
          color="#6366F1"
        />
      </View>
      <Text style={styles.featureTitle}>{feature.title}</Text>
      <Text style={styles.featureDescription}>{feature.description}</Text>
    </Animatable.View>
  );

  const TestimonialCard = ({ testimonial, index }) => (
    <Animatable.View
      animation="fadeInRight"
      delay={index * 100}
      duration={600}
      style={styles.testimonialCard}
    >
      <View style={styles.starsContainer}>
        {[...Array(testimonial.rating)].map((_, i) => (
          <Ionicons key={i} name="star" size={16} color="#FFC107" />
        ))}
      </View>
      <Text style={styles.testimonialText}>"{testimonial.text}"</Text>
      <View style={styles.testimonialAuthor}>
        <Text style={styles.authorName}>{testimonial.name}</Text>
        <Text style={styles.authorRole}>{testimonial.role}</Text>
      </View>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <LinearGradient
          colors={['#4F46E5', '#7C3AED', '#EC4899']}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.nav}>
              <Text style={styles.logo}>AI Study Planner</Text>
              <Animatable.View animation="pulse" iterationCount="infinite" duration={2000}>
                <TouchableOpacity
                  style={styles.menuButton}
                  onPress={() => navigation.openDrawer()} // Open drawer on press
                >
                  <Ionicons name="menu" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </Animatable.View>
            </View>

            <Animatable.View animation="fadeInDown" duration={800}>
              <View style={styles.heroContent}>
                <Text style={styles.heroTitle}>
                  Master Your Studies with{'\n'}
                  <Text style={styles.heroTitleAccent}>AI-Powered Planning</Text>
                </Text>
                <Text style={styles.heroSubtitle}>
                  Transform your learning journey with personalized study schedules, smart reminders, and
                  data-driven insights that adapt to your unique learning style.
                </Text>

                <View style={styles.heroButtons}>
                  <Animatable.View animation="bounceIn" delay={200} duration={600}>
                    <TouchableOpacity
                      style={styles.primaryButton}
                      onPress={() => navigation.navigate('ChatScreen')}
                    >
                      <Text style={styles.primaryButtonText}>Get Started Free</Text>
                      <Ionicons name="arrow-forward" size={20} color="black" style={styles.buttonIcon} />
                    </TouchableOpacity>
                  </Animatable.View>

                  <Animatable.View animation="bounceIn" delay={400} duration={600}>
                    <TouchableOpacity style={styles.secondaryButton}>
                      <Ionicons name="play-circle-outline" size={20} color="#FFFFFF" />
                      <Text style={styles.secondaryButtonText}>Watch Demo</Text>
                    </TouchableOpacity>
                  </Animatable.View>
                </View>
              </View>
            </Animatable.View>

            {/* Hero Illustration Placeholder */}
            <Animatable.View animation="zoomIn" duration={800} style={styles.heroIllustration}>
              <View style={styles.illustrationPlaceholder}>
                <MaterialIcons name="school" size={80} color="#FFFFFF" opacity={0.8} />
              </View>
            </Animatable.View>
          </View>
        </LinearGradient>

        {/* Features Section */}
        <View style={styles.section}>
          <Animatable.View animation="fadeIn" duration={600}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Why Choose AI Study Planner?</Text>
              <Text style={styles.sectionSubtitle}>
                Unlock your full potential with cutting-edge technology designed for modern learners
              </Text>
            </View>
          </Animatable.View>

          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <LinearGradient colors={['#F8FAFC', '#E2E8F0']} style={styles.statsContainer}>
            <Animatable.View animation="fadeInUp" duration={600}>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>50K+</Text>
                  <Text style={styles.statLabel}>Active Students</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>95%</Text>
                  <Text style={styles.statLabel}>Success Rate</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>4.9★</Text>
                  <Text style={styles.statLabel}>App Rating</Text>
                </View>
              </View>
            </Animatable.View>
          </LinearGradient>
        </View>

        {/* How it Works Section */}
        <View style={styles.section}>
          <Animatable.View animation="fadeIn" duration={600}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>How It Works</Text>
              <Text style={styles.sectionSubtitle}>
                Get started in three simple steps and transform your study routine
              </Text>
            </View>
          </Animatable.View>

          <View style={styles.stepsContainer}>
            {[
              {
                step: 1,
                title: 'Set Your Goals',
                desc: 'Tell us about your subjects, deadlines, and learning preferences',
              },
              {
                step: 2,
                title: 'AI Creates Your Plan',
                desc: 'Our intelligent algorithm designs a personalized study schedule',
              },
              {
                step: 3,
                title: 'Study & Succeed',
                desc: 'Follow your plan, track progress, and achieve your academic goals',
              },
            ].map((item, index) => (
              <Animatable.View
                key={index}
                animation="fadeInUp"
                delay={index * 100}
                duration={600}
                style={styles.stepItem}
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{item.step}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{item.title}</Text>
                  <Text style={styles.stepDescription}>{item.desc}</Text>
                </View>
              </Animatable.View>
            ))}
          </View>
        </View>

        {/* Testimonials Section */}
        <View style={styles.testimonialsSection}>
          <Animatable.View animation="fadeIn" duration={600}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitleWhite}>What Students Say</Text>
              <Text style={styles.sectionSubtitleWhite}>
                Join thousands of successful students who transformed their learning
              </Text>
            </View>
          </Animatable.View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.testimonialsScroll}>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </ScrollView>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <LinearGradient colors={['#4F46E5', '#7C3AED']} style={styles.ctaContainer}>
            <Animatable.View animation="fadeInUp" duration={600}>
              <Text style={styles.ctaTitle}>Ready to Transform Your Studies?</Text>
              <Text style={styles.ctaSubtitle}>
                Join thousands of students already using AI Study Planner to achieve their academic
                goals
              </Text>

              <View style={styles.ctaButtons}>
                <Animatable.View animation="bounceIn" delay={200} duration={600}>
                  <TouchableOpacity style={styles.ctaPrimaryButton}>
                    <Text style={styles.ctaPrimaryButtonText}>Start Free Trial</Text>
                  </TouchableOpacity>
                </Animatable.View>

                <Animatable.View animation="bounceIn" delay={400} duration={600}>
                  <TouchableOpacity style={styles.ctaSecondaryButton}>
                    <Text style={styles.ctaSecondaryButtonText}>Learn More</Text>
                  </TouchableOpacity>
                </Animatable.View>
              </View>

              <Text style={styles.ctaNote}>
                ✨ No credit card required • 14-day free trial • Cancel anytime
              </Text>
            </Animatable.View>
          </LinearGradient>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Animatable.View animation="fadeIn" duration={600}>
            <View style={styles.footerContent}>
              <Text style={styles.footerLogo}>AI Study Planner</Text>
              <Text style={styles.footerTagline}>
                Empowering students with AI-driven learning solutions
              </Text>

              <View style={styles.footerLinks}>
                <TouchableOpacity style={styles.footerLink}>
                  <Text style={styles.footerLinkText}>Privacy Policy</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerLink}>
                  <Text style={styles.footerLinkText}>Terms of Service</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerLink}>
                  <Text style={styles.footerLinkText}>Support</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.socialIcons}>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-twitter" size={24} color="#64748B" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-facebook" size={24} color="#64748B" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Ionicons name="logo-instagram" size={24} color="#64748B" />
                </TouchableOpacity>
              </View>

              <Text style={styles.copyright}>© 2024 AI Study Planner. All rights reserved.</Text>
            </View>
          </Animatable.View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  // Header Styles
  header: {
    paddingTop: 50,
    paddingBottom: 60,
    paddingHorizontal: 20,
  },
  headerContent: {
    flex: 1,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  menuButton: {
    padding: 8,
  },
  // Hero Styles
  heroContent: {
    alignItems: 'center',
    marginBottom: 40,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 40,
  },
  heroTitleAccent: {
    color: '#FDE68A',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  heroButtons: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 50,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  primaryButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  heroIllustration: {
    alignItems: 'center',
    marginTop: 20,
  },
  illustrationPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Section Styles
  section: {
    paddingHorizontal: 20,
    paddingVertical: 60,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  sectionTitleWhite: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionSubtitleWhite: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  // Features Styles
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: (width - 60) / 2,
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Stats Styles
  statsSection: {
    paddingHorizontal: 20,
  },
  statsContainer: {
    borderRadius: 20,
    padding: 40,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  // Steps Styles
  stepsContainer: {
    paddingHorizontal: 20,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
    paddingTop: 4,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  // Testimonials Styles
  testimonialsSection: {
    backgroundColor: '#1F2937',
    paddingVertical: 60,
  },
  testimonialsScroll: {
    paddingLeft: 20,
  },
  testimonialCard: {
    width: 280,
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    marginRight: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  testimonialText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  authorRole: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  // CTA Styles
  ctaSection: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  ctaContainer: {
    padding: 40,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  ctaSubtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  ctaButtons: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  ctaPrimaryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 50,
  },
  ctaPrimaryButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '600',
  },
  ctaSecondaryButton: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 50,
  },
  ctaSecondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  ctaNote: {
    fontSize: 14,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  // Footer Styles
  footer: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  footerContent: {
    alignItems: 'center',
  },
  footerLogo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  footerTagline: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 24,
  },
  footerLink: {
    marginHorizontal: 12,
    marginVertical: 4,
  },
  footerLinkText: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '500',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  socialIcon: {
    marginHorizontal: 12,
    padding: 8,
  },
  copyright: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

export default HomeScreen;