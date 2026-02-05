import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  StyleSheet,
  Image,
} from 'react-native';
import DashboardHeader from './DashboardHeader';
import SummaryCard from './SummaryCard';
import QuickActionButton from './QuickActionButton';
import RecentOrderItem from './RecentOrderItem';
import colors from '../../constants/colors';
// import { useAppSelector } from '../../redux/hooks';
import { StatusBar } from '../../components/StatusBar';
import { CurrencyFormate } from '../../utils/CurrencyFormate';
import { get } from '../../utils/network/Network';
import Loader from '../../components/Loader';
import { AsyncGet } from '../../utils/AsyncGetSet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { CopilotStep, walkthroughable, useCopilot } from 'react-native-copilot';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const WalkthroughableView = walkthroughable(View);

function DashboardScreen() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState([]);
  const [last_seven, setLastSeven] = useState([]);
  const [length, setLength] = useState(null);
  const status = {
    0: 'Pending',
    1: 'Completed',
    2: 'Cancelled',
  };
  const insets = useSafeAreaInsets();

  const { start } = useCopilot();

  useEffect(() => {
    const showDashboardGuide = async () => {
      if (!loading && !length) {
        setTimeout(start, 1200);
      }
    };
    showDashboardGuide();
  }, [length, loading]);

  useEffect(() => {
    GetService();
  }, []);

  const GetService = async () => {
    try {
      let res = await get('service/service-categories');
      setLength(res?.data?.data?.data?.length || null);
    } catch (err) {
      console.log('error', err);
    } finally {
      console.log('service count get...');
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const fetchData = async () => {
      try {
        const userName = await AsyncGet('userDetail', 'array');
        setName(userName.user.name);
        const result = await get('vendor/dashboard-details');
        setLastSeven(result?.data?.data?.last_seven_day_order);
        setDashboard(result?.data?.data);
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log('Fetch cancelled due to component unmount');
        } else {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup: abort fetch when component unmounts
    return () => controller.abort();
  }, []);

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar />
      <Loader visible={loading} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View
          style={{
            width: '100%',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <Image
            source={require('../../assets/image/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <DashboardHeader vendorName={`${name}`} />
        </View>
        {/* Summary Cards */}

        <View style={styles.summaryRow}>
          <SummaryCard
            title="Total Orders"
            value={CurrencyFormate(parseInt(dashboard.total_order_count))}
            icon="shopping-bag"
          />
          <SummaryCard
            title="Revenue"
            value={CurrencyFormate(parseInt(dashboard.allamount), 'currency')}
            icon="bar-chart"
          />
        </View>
        <View style={styles.summaryRow}>
          <SummaryCard
            title="Pending"
            value={CurrencyFormate(parseInt(dashboard.pending_order_count))}
            icon="clock"
          />
          <SummaryCard
            title="Inventory"
            value={CurrencyFormate(parseInt(dashboard.allservices))}
            icon="box"
          />
          {/* <CopilotStep
            text="This is your dashboard overview. Here you can quickly track total orders, revenue, pending orders, and your available inventory."
            order={1}
            name="summary"
          >
            <WalkthroughableView
              style={{
                width: 0,
                height: 0,
                opacity: 0,
                marginTop: responsiveHeight(20),
              }}
            ></WalkthroughableView>
          </CopilotStep> */}
        </View>

        {/* Quick Actions */}

        <View
          style={[
            styles.section,
            { flexDirection: 'row', justifyContent: 'space-between' },
          ]}
        >
          <CopilotStep
            text="Start by creating your first service so customers can place orders."
            order={2}
            name="addService"
          >
            <WalkthroughableView style={styles.copilotRow}>
              <QuickActionButton
                icon="plus-square"
                label="Add Service"
                navigationPath="ServiceListScreen"
              />
            </WalkthroughableView>
          </CopilotStep>

          <CopilotStep
            text="View and manage all your customer orders here."
            order={3}
            name="manageOrders"
          >
            <WalkthroughableView style={styles.copilotRow}>
              <QuickActionButton
                icon="list"
                label="Manage Orders"
                navigationPath="OrderScreen"
              />
            </WalkthroughableView>
          </CopilotStep>

          <CopilotStep
            text="Customize your account settings, and update your business details from here."
            order={4}
            name="settings"
          >
            <WalkthroughableView style={styles.copilotRow}>
              <QuickActionButton
                icon="settings"
                label="Settings"
                navigationPath="SettingListScreen"
              />
            </WalkthroughableView>
          </CopilotStep>
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          {last_seven.map((item, index) => (
            <RecentOrderItem
              key={index}
              orderId={`#${item?.id}`}
              customer={item?.customer?.name}
              amount={CurrencyFormate(item.total, 'currency')}
              status={status[item.status]}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default DashboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white, paddingBottom: 80 },
  scrollContainer: { padding: 16 },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  section: {
    marginTop: 24,
  },
  logo: {
    width: '40%',
    height: 70,
    padding: 20,
  },
  copilotRow: {
    width: '30%',
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
});
