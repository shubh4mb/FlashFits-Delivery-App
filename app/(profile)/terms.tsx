import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Linking,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

type TabType = 'terms' | 'trybuy' | 'conduct' | 'privacy';

export default function RiderTermsScreen() {
  const params = useLocalSearchParams<{ tab?: string }>();
  const initialTab = (params?.tab as TabType) || 'terms';
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Delivery Partner Policies</Text>
          <Text style={styles.headerSubtitle}>FlashFits Rider Terms & Guidelines</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'terms' && styles.tabButtonActive]}
            onPress={() => setActiveTab('terms')}
          >
            <Ionicons
              name="document-text-outline"
              size={16}
              color={activeTab === 'terms' ? '#FFFFFF' : '#4B5563'}
              style={{ marginRight: 6 }}
            />
            <Text style={[styles.tabButtonText, activeTab === 'terms' && styles.tabButtonTextActive]}>
              Partner Terms
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'trybuy' && styles.tabButtonActive]}
            onPress={() => setActiveTab('trybuy')}
          >
            <Ionicons
              name="shirt-outline"
              size={16}
              color={activeTab === 'trybuy' ? '#FFFFFF' : '#4B5563'}
              style={{ marginRight: 6 }}
            />
            <Text style={[styles.tabButtonText, activeTab === 'trybuy' && styles.tabButtonTextActive]}>
              Try & Buy Rules
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'conduct' && styles.tabButtonActive]}
            onPress={() => setActiveTab('conduct')}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={16}
              color={activeTab === 'conduct' ? '#FFFFFF' : '#4B5563'}
              style={{ marginRight: 6 }}
            />
            <Text style={[styles.tabButtonText, activeTab === 'conduct' && styles.tabButtonTextActive]}>
              Code of Conduct
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'privacy' && styles.tabButtonActive]}
            onPress={() => setActiveTab('privacy')}
          >
            <Ionicons
              name="location-outline"
              size={16}
              color={activeTab === 'privacy' ? '#FFFFFF' : '#4B5563'}
              style={{ marginRight: 6 }}
            />
            <Text style={[styles.tabButtonText, activeTab === 'privacy' && styles.tabButtonTextActive]}>
              GPS & Privacy
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Main Content */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Effective Date Badge */}
        <View style={styles.badgeBanner}>
          <Ionicons name="information-circle" size={18} color="#2563EB" />
          <Text style={styles.badgeText}>
            Updated: September 2026 • Version 2.4 • Applies to all active delivery partners
          </Text>
        </View>

        {/* TAB 1: Partner Terms */}
        {activeTab === 'terms' && (
          <View style={styles.policyCard}>
            <Text style={styles.policyHeading}>1. Independent Partner Status</Text>
            <Text style={styles.paragraph}>
              You are an independent delivery service contractor. Nothing in this agreement creates any
              employer-employee, joint venture, or agency relationship between you and FlashFits. You
              retain the freedom to choose your operating hours, accept or reject delivery requests within
              platform parameters, and manage your delivery operations.
            </Text>

            <Text style={styles.policyHeading}>2. Partner Eligibility & Documentation</Text>
            <Text style={styles.paragraph}>
              To operate as a FlashFits Delivery Partner, you must maintain:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Valid Indian Driving License for two-wheelers.</Text>
              <Text style={styles.bulletItem}>• Valid Vehicle Registration Certificate (RC) & active motor insurance.</Text>
              <Text style={styles.bulletItem}>• Valid PAN Card and Aadhaar verification.</Text>
              <Text style={styles.bulletItem}>• An active bank account registered under your own legal name for payouts.</Text>
              <Text style={styles.bulletItem}>• A functional GPS-enabled smartphone running the latest FlashFits Rider app.</Text>
            </View>

            <Text style={styles.policyHeading}>3. Order Assignment & Pickup SLA</Text>
            <Text style={styles.paragraph}>
              When an order broadcast is assigned to you:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Acceptance Window:</Text> You have 15 to 30 seconds to accept the incoming dispatch.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Store Arrival SLA:</Text> Reach the designated partner store/warehouse within the estimated 10-15 minutes.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Store Handshake:</Text> Share the last 4 digits of the Order ID (#XXXX) with the merchant and collect the 4-digit pickup OTP.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Zip Cover Verification:</Text> Inspect that the FlashFits Zip Cover is sealed with an untampered security barcode tag before starting delivery.
              </Text>
            </View>

            <Text style={styles.policyHeading}>4. Cash on Delivery (COD) & Fiduciary Duty</Text>
            <Text style={styles.paragraph}>
              Any cash collected from customers during order settlements is held strictly in fiduciary
              trust for FlashFits. You agree to remit collected COD amounts via the in-app digital
              remittance gateway or bank deposit within the specified SLA (daily or upon reaching the ₹5,000
              cash-in-hand limit). Failure to remit collected cash constitutes breach of trust and leads
              to instant account locking and legal action.
            </Text>

            <Text style={styles.policyHeading}>5. Earnings & Weekly Payouts</Text>
            <Text style={styles.paragraph}>
              Earnings consist of base delivery pay, per-kilometer distance allowance, doorstep trial wait
              compensation, and incentive bonuses. Payouts are transferred automatically to your verified bank
              account on a weekly cycle (or daily express payout if enrolled), subject to applicable TDS
              deductions under Indian Income Tax law.
            </Text>

            <Text style={styles.policyHeading}>6. Zero Tolerance for Parcel Tampering</Text>
            <Text style={styles.paragraph}>
              Opening customer parcels, trying on clothes, replacing items, removing tags, or causing intentional
              damage is strictly prohibited. Any verified tampering results in immediate permanent blacklisting,
              forfeiture of pending earnings, and criminal complaint filing under IPC sections.
            </Text>
          </View>
        )}

        {/* TAB 2: Try & Buy Protocol */}
        {activeTab === 'trybuy' && (
          <View style={styles.policyCard}>
            <Text style={styles.policyHeading}>1. Doorstep Handshake & Trial Initiation</Text>
            <Text style={styles.paragraph}>
              Upon reaching the customer delivery address:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Ring bell / contact customer politely via the masked in-app calling system.</Text>
              <Text style={styles.bulletItem}>• Request the customer's 4-digit delivery handshake OTP.</Text>
              <Text style={styles.bulletItem}>• Hand over the sealed FlashFits Zip Cover once OTP is verified.</Text>
              <Text style={styles.bulletItem}>• Explain that the customer has up to 15–30 minutes to try on garments in their home.</Text>
            </View>

            <Text style={styles.policyHeading}>2. Doorstep Waiting Protocol</Text>
            <Text style={styles.paragraph}>
              • Wait patiently in the designated residential lobby / outside doorstep during the active trial timer.
              {'\n'}• Do NOT enter the customer's private residence or fitting area under any circumstances.
              {'\n'}• Your time spent waiting is compensated via the FlashFits Try & Buy doorstep waiting incentive.
            </Text>

            <Text style={styles.policyHeading}>3. Post-Trial Selection & Reconciliation</Text>
            <Text style={styles.paragraph}>
              Once trial concludes, the customer will decide which garments to KEEP and which to RETURN:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Kept Items:</Text> Confirm kept items in the Rider app. Collect payment (via dynamic Razorpay QR code or exact Cash on Delivery) only for kept items + delivery fee.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Returned Items:</Text> Verify that all brand tags, price tags, and security seals are intact and garments are unsoiled and unwashed.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Mandatory Photo Proof:</Text> You MUST use the in-app camera to take a clear, well-lit photograph of all returned garments showing tags attached.
              </Text>
              <Text style={styles.bulletItem}>
                • <Text style={styles.bold}>Return OTP:</Text> Enter the customer's return confirmation OTP to seal the return transaction.
              </Text>
            </View>

            <Text style={styles.policyHeading}>4. Immediate Return to Merchant Store</Text>
            <Text style={styles.paragraph}>
              Returned garments must be securely repacked in the FlashFits Zip Cover and returned immediately
              to the merchant boutique on your return trip. The merchant will inspect the items and share the
              return completion OTP with you. Do not hold returned merchandise overnight.
            </Text>
          </View>
        )}

        {/* TAB 3: Code of Conduct & Safety */}
        {activeTab === 'conduct' && (
          <View style={styles.policyCard}>
            <Text style={styles.policyHeading}>1. Professional Etiquette & Zero Harassment</Text>
            <Text style={styles.paragraph}>
              FlashFits enforces a strict zero-tolerance policy against any form of harassment, discrimination,
              stalking, inappropriate language, or aggressive behavior toward customers, merchant staff, or
              support personnel. Violations will result in immediate police escalation and permanent deactivation.
            </Text>

            <Text style={styles.policyHeading}>2. Customer Privacy Protection</Text>
            <Text style={styles.paragraph}>
              Customer phone numbers and delivery addresses are confidential. You must NOT:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Save customer phone numbers to your personal phonebook.</Text>
              <Text style={styles.bulletItem}>• Contact customers via WhatsApp, SMS, or calls outside active delivery.</Text>
              <Text style={styles.bulletItem}>• Share customer names, addresses, or purchase details on social media.</Text>
            </View>

            <Text style={styles.policyHeading}>3. Substance Abuse & Road Safety</Text>
            <Text style={styles.paragraph}>
              • Helmets are mandatory at all times during transit.
              {'\n'}• Never ride under the influence of alcohol, drugs, or intoxicating substances.
              {'\n'}• Adhere to all speed limits, traffic signals, and municipal transport regulations.
              {'\n'}• Maintain your vehicle in a safe, roadworthy condition with functional brakes and headlights.
            </Text>

            <Text style={styles.policyHeading}>4. Emergency Support & Accident Cover</Text>
            <Text style={styles.paragraph}>
              In the event of an accident, vehicle breakdown, or safety incident during an active delivery,
              use the in-app Emergency SOS button or immediately contact Rider Support. All active on-shift
              delivery partners are covered under the FlashFits Partner Accidental Safety Care Net.
            </Text>
          </View>
        )}

        {/* TAB 4: Location Tracking & Privacy */}
        {activeTab === 'privacy' && (
          <View style={styles.policyCard}>
            <Text style={styles.policyHeading}>1. Real-Time GPS Tracking Consent</Text>
            <Text style={styles.paragraph}>
              To power hyperlocal deliveries and ensure partner safety, the FlashFits Rider app accesses
              your device's fine location coordinates (including background location) while you are:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Marked as "Online" and available for order dispatches.</Text>
              <Text style={styles.bulletItem}>• En route to pickup at merchant stores.</Text>
              <Text style={styles.bulletItem}>• En route to customer delivery or returning items to merchants.</Text>
            </View>

            <Text style={styles.policyHeading}>2. When Tracking Stops</Text>
            <Text style={styles.paragraph}>
              GPS location streaming automatically ceases when you switch your status to "Offline" or log out
              of the Rider app. FlashFits does not track or store your location when you are off-duty.
            </Text>

            <Text style={styles.policyHeading}>3. Usage of Telemetry Data</Text>
            <Text style={styles.paragraph}>
              Location data is used exclusively to:
            </Text>
            <View style={styles.bulletList}>
              <Text style={styles.bulletItem}>• Broadcast live delivery arrival times to customers on the interactive map.</Text>
              <Text style={styles.bulletItem}>• Calculate precise distance payouts and fuel allowances for each completed trip.</Text>
              <Text style={styles.bulletItem}>• Assist emergency services in the event of an SOS or roadside accident.</Text>
              <Text style={styles.bulletItem}>• Verify order handshake location boundaries.</Text>
            </View>

            <Text style={styles.policyHeading}>4. Data Security & Storage</Text>
            <Text style={styles.paragraph}>
              All location pings and personal identifiers (PAN, KYC documents, banking tokens) are encrypted
              using bank-grade SSL/TLS and stored in compliance with Indian Information Technology regulations.
            </Text>
          </View>
        )}

        {/* Help & Support Footer */}
        <View style={styles.supportCard}>
          <Ionicons name="headset" size={24} color="#2563EB" />
          <View style={styles.supportContent}>
            <Text style={styles.supportTitle}>Questions about Partner Policies?</Text>
            <Text style={styles.supportText}>
              Reach our 24/7 Rider Grievance & Safety Desk at partner-support@flashfits.com or call our
              toll-free partner helpline.
            </Text>
          </View>
        </View>

        <View style={styles.footerSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  tabContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tabScrollContent: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  tabButtonActive: {
    backgroundColor: '#1E293B',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  tabButtonTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
  },
  badgeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 10,
  },
  badgeText: {
    flex: 1,
    fontSize: 12,
    color: '#1E40AF',
    fontWeight: '500',
    lineHeight: 16,
  },
  policyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  policyHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginTop: 14,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  bold: {
    fontWeight: '700',
    color: '#1F2937',
  },
  bulletList: {
    paddingLeft: 6,
    marginBottom: 10,
    gap: 6,
  },
  bulletItem: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 19,
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
    marginTop: 8,
  },
  supportContent: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  supportText: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },
  footerSpacing: {
    height: 30,
  },
});
