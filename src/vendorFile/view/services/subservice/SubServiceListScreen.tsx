import React, { useRef, useState } from 'react';
import {
  Image,
  Modal,
  SafeAreaView,
  ToastAndroid,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import colors from '../../../constants/colors';
import {
  PaginatedList,
  PaginatedListRef,
} from '../../../components/PaginatedList';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import VectorIcon from '../../../utils/VectorIcon';
import Loader from '../../../components/Loader';
import { del } from '../../../utils/network/Network';
import { showSuccess } from '../../../utils/Message';
import Header from '../../../components/Header';
import { useRoute } from '@react-navigation/native';

type Service = {
  id: string;
  service_name: string;
  service_image: string;
  status: string;
  created_at: string;
};

const SubServiceListScreen = () => {
  const listRef = useRef<PaginatedListRef>(null);
  const route = useRoute();
  const { categoryId, categoryName } = route.params as {
    categoryId: number;
    categoryName: string;
  };
  const [loading, setLoading] = useState(false);
  const navigation: any = useNavigation();
  const [selectedItem, setSelectedItem] = useState<Service | null>(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const openModal = (item: Service, index: number) => {
    setSelectedItem(item);
    setCategoryIndex(index);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedItem(null);
  };

  const handleEdit = () => {
    closeModal();
    navigation.navigate('SubServiceEditScreen', {
      service: selectedItem,
      categoryId: categoryId,
      categoryName: categoryName,
    });
  };

  const handleDelete = async () => {
    //handleRemove();
    setLoading(true);
    closeModal();
    const result = await del(`service/services/${selectedItem.id}`);
    setLoading(false);
    if (result.data.status) {
      listRef.current?.removeItem(categoryIndex);
      showSuccess(result.data.message);
    }
  };

  const handleView = () => {
    navigation.navigate('SubServiceViewScreen', { category: selectedItem });
    closeModal();
  };
  const renderItem = ({ item, index }: { item: Service; index: number }) => {
    const isActive = item.status === 'active';

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: item.service_image }} style={styles.image} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.service_name}</Text>
            <Text style={styles.date}>Registered: {item.created_at}</Text>

            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: isActive ? colors.success : colors.danger,
                  },
                ]}
              >
                <Text style={styles.statusText}>
                  {isActive ? 'Active' : 'Inactive'}
                </Text>
              </View>
            </View>
          </View>
          <View>
            <TouchableOpacity
              onPress={() => openModal(item, index)}
              style={styles.menuIcon}
            >
              <VectorIcon
                set="material"
                name="more-vert"
                size={responsiveFontSize(3.7)}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ marginTop: 40 }} />
      <Header
        title="Services"
        button={
          <View
            style={{ width: '100%', marginBottom: 14, alignItems: 'center' }}
          >
            <TouchableOpacity
              style={styles.serviceAddButton}
              onPress={() =>
                navigation.navigate('Subservice', {
                  categoryId: categoryId,
                  categoryName: categoryName,
                })
              }
            >
              <Text style={styles.serviceAddText}>Add</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.body}>
        <PaginatedList<Service>
          ref={listRef}
          endpoint={`service/services-list/${categoryId}`}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
        <Modal
          visible={isModalVisible}
          transparent
          animationType="fade"
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <View
                  style={{
                    width: '80%',
                    marginBottom: 10,
                    alignItems: 'center',
                  }}
                >
                  <Text style={styles.modalTitle}>Choose an Action</Text>
                </View>
                <TouchableOpacity onPress={closeModal}>
                  <VectorIcon
                    set="material"
                    name="close"
                    size={responsiveFontSize(3.7)}
                    color={colors.primary}
                    style={styles.actionIcon}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleView}
              >
                <VectorIcon
                  set="material"
                  name="visibility"
                  size={responsiveFontSize(3.7)}
                  color={colors.primary}
                  style={styles.actionIcon}
                />
                <Text style={styles.actionText}>View</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleEdit}
              >
                <VectorIcon
                  set="material"
                  name="edit"
                  size={responsiveFontSize(3.7)}
                  color={colors.primary}
                  style={styles.actionIcon}
                />
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleDelete}
              >
                <VectorIcon
                  set="material"
                  name="delete"
                  size={responsiveFontSize(3.7)}
                  color={colors.primary}
                  style={styles.actionIcon}
                />
                <Text style={[styles.actionText, { color: colors.danger }]}>
                  Delete
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={closeModal}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default SubServiceListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  body: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderColor: colors.lightGray,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.dark,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
    backgroundColor: colors.gray,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginRight: 8,
  },
  statusText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  date: {
    fontSize: responsiveFontSize(1.7),
    color: colors.lightText,
    marginBottom: 6,
  },
  upcomingBadge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 4,
  },
  upcomingText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuIcon: {
    padding: 8,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCard: {
    width: '85%',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 16,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6,
    width: '100%',
  },

  actionIcon: {
    marginRight: 10,
  },

  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },

  cancelButton: {
    marginTop: 14,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },

  cancelText: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },

  serviceAddButton: {
    backgroundColor: colors.primary,
    marginTop: 7,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: -30,
  },
  serviceAddText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
});
