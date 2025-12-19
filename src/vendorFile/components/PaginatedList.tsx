import React, { JSX, useEffect, useState,useImperativeHandle,
  forwardRef, 
  useCallback} from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { get } from '../utils/network/Network';
import Loader from './Loader';
import { useFocusEffect } from '@react-navigation/native';
import VectorIcon from '../utils/VectorIcon';
import colors from '../constants/colors';

interface PaginatedListProps<T> {
  endpoint: string;
  renderItem: ({ item }: { item: T }) => JSX.Element;
  keyExtractor: (item: T, index: number) => string;
  pageSize?: number;
  categoryIndex?:number
}
export type PaginatedListRef = {
  removeItem: (id: number) => void;
  refresh: () => void;
};

function PaginatedListInner<T>({
  endpoint,
  renderItem,
  keyExtractor,
  pageSize = 10,
  categoryIndex,
}: PaginatedListProps<T>,
ref: React.Ref<PaginatedListRef>) {
  const [data, setData] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false); // for scroll pagination
  const [initialLoading, setInitialLoading] = useState(true); // for full loader
  const [refreshing, setRefreshing] = useState(false); // for pull-to-refresh

  const fetchData = async (pageNumber: number, isRefresh = false) => {
    if (loading || (pageNumber > lastPage && !isRefresh)) return;

    if (isRefresh) {
      setRefreshing(true);
    } else if (pageNumber === 1) {
      setInitialLoading(true);
    } else {
      setLoading(true);
    }

    try {
     const response = await get(`${endpoint}?page=${pageNumber}`);
    
     const result = response.data.data;
    
      if (isRefresh || pageNumber === 1) {
        setData(result.data);
      } else {
        setData(prev => [...prev, ...result.data]);
      }

      setPage(result.current_page + 1);
      setLastPage(result.last_page);
    } catch (error) {
      console.error('Pagination fetch error:', error);
    }

    setLoading(false);
    setRefreshing(false);
    setInitialLoading(false);
  };

    useFocusEffect( 
      useCallback(() => {
      fetchData(1);
    }, []))
 

    // Expose methods to parent
    useImperativeHandle(ref, () => ({
      removeItem: (id:number) => {
        setData(prev => prev.filter((_, i) => i !== id));
        console.log(id);
      },
      refresh: () => fetchData(1, true),
    }));

  const renderFooter = () =>
    loading ? (
      <ActivityIndicator size="small" color="#0000ff" style={{ marginVertical: 16 }} />
    ) : null;

  if (initialLoading) {
    return <Loader visible={initialLoading} />;
  }
 // 🔹 Empty state
 if (data.length === 0) {
  return (
    <View style={styles.emptyContainer}>
      <VectorIcon
        set="material"
        name="move-to-inbox"
        size={80}
        color={colors.orange}
      />
      <Text style={styles.emptyTitle}>No Data Found</Text>
      <Text style={styles.emptySubtitle}>
        Pull down to refresh or try again later
      </Text>
    </View>
  );
}
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      onEndReached={() => fetchData(page)}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => fetchData(1, true)}
        />
      }
      showsVerticalScrollIndicator={false} 
      showsHorizontalScrollIndicator={false} 
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 10,
    color: "#333",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
    textAlign: "center",
  }
});

export const PaginatedList = forwardRef(PaginatedListInner) as <T>(
  props: PaginatedListProps<T> & { ref?: React.Ref<PaginatedListRef> }
) => ReturnType<typeof PaginatedListInner>;