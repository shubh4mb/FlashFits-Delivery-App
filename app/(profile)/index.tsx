import React, { useEffect, useState } from 'react';
import { getSocket, clearCurrentOrder, disconnectRiderSocket } from '../../config/socketConfig';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getRider } from '../api/auth';
import { clearTrackingOnLogout } from '../../utils/updateLocation';

const ProfilePage = () => {
  const [rider, setRider] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getRider();
        if (response?.success && response?.rider) {
          setRider(response.rider);
        } else if (response?.rider) {
          setRider(response.rider);
        }
      } catch (error) {
        console.error('Error fetching rider profile:', error);
        Alert.alert('Error', 'Failed to load profile details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            // 1️⃣ Disconnect socket cleanly
            disconnectRiderSocket();

            // 2️⃣ Clear storage & tracking
            await clearTrackingOnLogout();
            await clearCurrentOrder();
            await SecureStore.deleteItemAsync('token');
            await SecureStore.deleteItemAsync('refreshToken');
            await SecureStore.deleteItemAsync('deliveryRiderId');
            await SecureStore.deleteItemAsync('isOnline');

            // 3️⃣ Navigate
            console.log('User logged out, tracking stopped, and tokens deleted');
            router.replace('/(auth)');
          } catch (error) {
            console.error('Error during logout:', error);
            Alert.alert('Error', 'Failed to logout. Please try again.');
          }
        },
      },
    ]);
  };

  const ProfileItem = ({ label, value }: { label: string; value?: string | null }) => (
    <View style={styles.profileItem}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || '--'}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Profile</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.profileHeader}>
          <Text style={styles.headerName}>{rider?.fullName || 'Delivery Partner'}</Text>
          <Text style={styles.headerPhone}>📞 {rider?.phone || '--'}</Text>
          <Text style={styles.headerEmail}>✉️ {rider?.email || '--'}</Text>
        </View>

        {/* Profile Information */}
        <View style={styles.profileSection}>
          <Text style={styles.sectionTitle}>Delivery Area Details</Text>
          <ProfileItem label="Assigned City" value={rider?.city} />
          <ProfileItem label="Assigned Zone" value={rider?.zoneName} />
          <ProfileItem label="Pincode" value={rider?.pincode} />
          <ProfileItem label="Status" value={rider?.status?.toUpperCase()} />
        </View>

        {/* Legal & Policies */}
        <View style={styles.profileSection}>
          <Text style={styles.sectionTitle}>Legal & Partner Policies</Text>

          <TouchableOpacity
            style={styles.legalItem}
            onPress={() => router.push('/(profile)/terms?tab=terms')}
          >
            <View style={styles.legalIconContainer}>
              <Ionicons name="document-text-outline" size={20} color="#2563EB" />
            </View>
            <View style={styles.legalTextContainer}>
              <Text style={styles.legalItemTitle}>Partner Terms of Service</Text>
              <Text style={styles.legalItemSubtitle}>Independent contractor terms & conditions</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.legalItem}
            onPress={() => router.push('/(profile)/terms?tab=trybuy')}
          >
            <View style={styles.legalIconContainer}>
              <Ionicons name="shirt-outline" size={20} color="#10B981" />
            </View>
            <View style={styles.legalTextContainer}>
              <Text style={styles.legalItemTitle}>Try & Buy Delivery & Return Protocol</Text>
              <Text style={styles.legalItemSubtitle}>Doorstep trial, inspection & photo proof rules</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.legalItem}
            onPress={() => router.push('/(profile)/terms?tab=conduct')}
          >
            <View style={styles.legalIconContainer}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#F59E0B" />
            </View>
            <View style={styles.legalTextContainer}>
              <Text style={styles.legalItemTitle}>Code of Conduct & Safety Guidelines</Text>
              <Text style={styles.legalItemSubtitle}>Customer safety, zero harassment & road rules</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.legalItem, { borderBottomWidth: 0 }]}
            onPress={() => router.push('/(profile)/terms?tab=privacy')}
          >
            <View style={styles.legalIconContainer}>
              <Ionicons name="location-outline" size={20} color="#8B5CF6" />
            </View>
            <View style={styles.legalTextContainer}>
              <Text style={styles.legalItemTitle}>GPS & Location Privacy Policy</Text>
              <Text style={styles.legalItemSubtitle}>How background location is used on active shifts</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#888',
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  // 🔹 Navbar
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 3,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  navTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContainer: {
    paddingBottom: 40,
  },

  // 🔹 Profile Header (like your screenshot)
  profileHeader: {
    backgroundColor: '#EAF3FF', // light blue background
    margin: 20,
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  headerName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 5,
  },
  headerPhone: {
    fontSize: 16,
    color: '#4A4A4A',
    marginBottom: 5,
  },
  headerEmail: {
    fontSize: 16,
    color: '#4A4A4A',
  },

  // 🔹 Profile Information Section
  profileSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
  },
  profileItem: {
    marginBottom: 15,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  // 🔹 Action Buttons
  actionSection: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  editButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#6c757d',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  settingsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#dc3545',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  legalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  legalIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  legalTextContainer: {
    flex: 1,
  },
  legalItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  legalItemSubtitle: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
});

export default ProfilePage;
