    import React from 'react';
    import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    StatusBar,
    } from 'react-native';
    import { DrawerContentScrollView } from '@react-navigation/drawer';
    import { LinearGradient } from 'expo-linear-gradient';
    import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

    const CustomDrawerContent = (props) => {
    const menuItems = [
        {
        label: 'Dashboard',
        icon: 'home-outline',
        iconLibrary: Ionicons,
        route: 'Home',
        color: '#4F46E5'
        },
        {
        label: 'Study Plans',
        icon: 'calendar-outline',
        iconLibrary: Ionicons,
        route: 'StudyPlans',
        color: '#059669'
        },
        {
        label: 'Progress',
        icon: 'bar-chart-outline',
        iconLibrary: Ionicons,
        route: 'Progress',
        color: '#DC2626'
        },
        {
        label: 'Materials',
        icon: 'book-open',
        iconLibrary: Feather,
        route: 'Materials',
        color: '#7C2D12'
        },
        {
        label: 'AI Insights',
        icon: 'psychology',
        iconLibrary: MaterialIcons,
        route: 'AIInsights',
        color: '#7C3AED'
        },
        {
        label: 'Goals',
        icon: 'flag-outline',
        iconLibrary: Ionicons,
        route: 'Goals',
        color: '#EA580C'
        },
        {
        label: 'Reminders',
        icon: 'notifications-outline',
        iconLibrary: Ionicons,
        route: 'Reminders',
        color: '#0891B2'
        }
    ];

    const bottomMenuItems = [
        {
        label: 'Settings',
        icon: 'settings-outline',
        iconLibrary: Ionicons,
        route: 'Settings',
        color: '#6B7280'
        },
        {
        label: 'Help & Support',
        icon: 'help-circle-outline',
        iconLibrary: Ionicons,
        route: 'Help',
        color: '#6B7280'
        }
    ];

    const IconComponent = ({ iconLibrary: IconLib, name, size, color }) => (
        <IconLib name={name} size={size} color={color} />
    );

    const MenuItem = ({ item, isActive = false, onPress }) => (
        <TouchableOpacity
        style={[
            styles.menuItem,
            isActive && styles.activeMenuItem
        ]}
        onPress={onPress}
        activeOpacity={0.7}
        >
        <View style={[
            styles.menuIconContainer,
            isActive && { backgroundColor: `${item.color}15` }
        ]}>
            <IconComponent
            iconLibrary={item.iconLibrary}
            name={item.icon}
            size={22}
            color={isActive ? item.color : '#6B7280'}
            />
        </View>
        <Text style={[
            styles.menuLabel,
            isActive && { color: item.color, fontWeight: '600' }
        ]}>
            {item.label}
        </Text>
        {isActive && <View style={[styles.activeIndicator, { backgroundColor: item.color }]} />}
        </TouchableOpacity>
    );

    const handleMenuPress = (route) => {
        // Navigate to the route
        if (props.navigation.navigate) {
        props.navigation.navigate(route);
        }
        // Close the drawer
        if (props.navigation.closeDrawer) {
        props.navigation.closeDrawer();
        }
    };

    const currentRoute = props.state?.routeNames[props.state?.index] || 'Home';

    return (
        <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
        
        {/* Header Section */}
        <LinearGradient
            colors={['#4F46E5', '#7C3AED']}
            style={styles.header}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
                <View style={styles.logoIcon}>
                <MaterialIcons name="school" size={32} color="#FFFFFF" />
                </View>
                <Text style={styles.logoText}>AI Study Planner</Text>
            </View>
            
            <View style={styles.userInfo}>
                <View style={styles.avatar}>
                <Ionicons name="person" size={24} color="#4F46E5" />
                </View>
                <View style={styles.userDetails}>
                <Text style={styles.userName}>Welcome Back!</Text>
                <Text style={styles.userEmail}>student@example.com</Text>
                </View>
            </View>
            </View>
        </LinearGradient>

        {/* Menu Content */}
        <DrawerContentScrollView 
            {...props} 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.menuContent}>
            {/* Main Menu Items */}
            <View style={styles.menuSection}>
                <Text style={styles.sectionTitle}>Main Menu</Text>
                {menuItems.map((item, index) => (
                <MenuItem
                    key={index}
                    item={item}
                    isActive={currentRoute === item.route}
                    onPress={() => handleMenuPress(item.route)}
                />
                ))}
            </View>

            {/* Study Stats */}
            <View style={styles.statsSection}>
                <Text style={styles.sectionTitle}>Today's Progress</Text>
                <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <View style={styles.statIcon}>
                    <Ionicons name="time-outline" size={18} color="#059669" />
                    </View>
                    <View style={styles.statContent}>
                    <Text style={styles.statValue}>2.5 hrs</Text>
                    <Text style={styles.statLabel}>Study Time</Text>
                    </View>
                </View>
                
                <View style={styles.statItem}>
                    <View style={styles.statIcon}>
                    <Ionicons name="checkmark-circle-outline" size={18} color="#DC2626" />
                    </View>
                    <View style={styles.statContent}>
                    <Text style={styles.statValue}>3/5</Text>
                    <Text style={styles.statLabel}>Tasks Done</Text>
                    </View>
                </View>
                
                <View style={styles.statItem}>
                    <View style={styles.statIcon}>
                    <Ionicons name="trending-up-outline" size={18} color="#7C3AED" />
                    </View>
                    <View style={styles.statContent}>
                    <Text style={styles.statValue}>85%</Text>
                    <Text style={styles.statLabel}>Weekly Goal</Text>
                    </View>
                </View>
                </View>
            </View>

            {/* Quick Actions */}
            <View style={styles.quickActionsSection}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <TouchableOpacity style={styles.quickActionButton}>
                <LinearGradient
                    colors={['#4F46E5', '#7C3AED']}
                    style={styles.quickActionGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                >
                    <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.quickActionText}>Create New Plan</Text>
                </LinearGradient>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.quickActionButtonSecondary}>
                <Ionicons name="bulb-outline" size={20} color="#4F46E5" />
                <Text style={styles.quickActionTextSecondary}>AI Recommendations</Text>
                </TouchableOpacity>
            </View>
            </View>
        </DrawerContentScrollView>

        {/* Bottom Menu Items */}
        <View style={styles.bottomMenu}>
            {bottomMenuItems.map((item, index) => (
            <MenuItem
                key={index}
                item={item}
                isActive={currentRoute === item.route}
                onPress={() => handleMenuPress(item.route)}
            />
            ))}
            
            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
                <Ionicons name="log-out-outline" size={22} color="#DC2626" />
            </View>
            <Text style={[styles.menuLabel, { color: '#DC2626' }]}>Logout</Text>
            </TouchableOpacity>
        </View>
        </SafeAreaView>
    );
    };

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    
    // Header Styles
    header: {
        paddingHorizontal: 20,
        paddingVertical: 24,
    },
    headerContent: {
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    logoIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        width: '100%',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    userDetails: {
        flex: 1,
    },
    userName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    userEmail: {
        fontSize: 12,
        color: '#E5E7EB',
        marginTop: 2,
    },

    // Menu Styles
    scrollView: {
        flex: 1,
    },
    menuContent: {
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    menuSection: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6B7280',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
        marginLeft: 4,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 12,
        marginBottom: 4,
        position: 'relative',
    },
    activeMenuItem: {
        backgroundColor: '#F8FAFC',
    },
    menuIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    menuLabel: {
        fontSize: 15,
        color: '#374151',
        flex: 1,
    },
    activeIndicator: {
        width: 3,
        height: 20,
        borderRadius: 2,
        position: 'absolute',
        right: 0,
    },

    // Stats Section
    statsSection: {
        marginBottom: 32,
    },
    statsContainer: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    statIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    statContent: {
        flex: 1,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
    },
    statLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 1,
    },

    // Quick Actions
    quickActionsSection: {
        marginBottom: 32,
    },
    quickActionButton: {
        borderRadius: 12,
        marginBottom: 8,
        overflow: 'hidden',
    },
    quickActionGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    quickActionText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
    quickActionButtonSecondary: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    quickActionTextSecondary: {
        color: '#4F46E5',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },

    // Bottom Menu
    bottomMenu: {
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: '#FAFBFC',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderRadius: 12,
        marginTop: 8,
    },
    });

    export default CustomDrawerContent;