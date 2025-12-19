// import React, {
//   JSX,
//   useEffect,
//   useState,
//   useImperativeHandle,
//   forwardRef,
//   useCallback,
// } from 'react';
// import {
//   ActivityIndicator,
//   FlatList,
//   RefreshControl,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import Loader from './Loader';
// import { useFocusEffect } from '@react-navigation/native';
// import VectorIcon from '../utils/VectorIcon';
// import COLORS from './Colors';
// import { get } from './axios';

// interface PaginatedListProps<T> {
//   endpoint: string;
//   renderItem: ({ item }: { item: T }) => JSX.Element;
//   keyExtractor: (item: T, index: number) => string;
//   pageSize?: number;
//   categoryIndex?: number;
//   searchQuery?: string;
// }
// export type PaginatedListRef = {
//   removeItem: (id: number) => void;
//   refresh: () => void;
// };

// function PaginatedListInner<T>(
//   {
//     endpoint,
//     renderItem,
//     keyExtractor,
//     pageSize = 10,
//     categoryIndex,
//     searchQuery = '',
//   }: PaginatedListProps<T>,
//   ref: React.Ref<PaginatedListRef>,
// ) {
//   const [data, setData] = useState<T[]>([]);
//   const [page, setPage] = useState(1);
//   const [lastPage, setLastPage] = useState(1);
//   const [loading, setLoading] = useState(false); // for scroll pagination
//   const [initialLoading, setInitialLoading] = useState(true); // for full loader
//   const [refreshing, setRefreshing] = useState(false); // for pull-to-refresh
//   const [originalData, setOriginalData] = useState<T[]>([]);
//   const [filteredData, setFilteredData] = useState<T[]>([]);

//   const fetchData = async (pageNumber: number, isRefresh = false) => {
//     if (loading || (pageNumber > lastPage && !isRefresh)) return;

//     if (isRefresh) {
//       setRefreshing(true);
//     } else if (pageNumber === 1) {
//       setInitialLoading(true);
//     } else {
//       setLoading(true);
//     }

//     try {
//       const response = await get(`${endpoint}?page=${pageNumber}`);
//       const result = response.data.data;
//       console.log('ttttttttt', result);
//       // if (isRefresh || pageNumber === 1) {
//       //   setData(result.data);
//       // } else {
//       //   setData(prev => [...prev, ...result.data]);
//       // }

//       if (isRefresh || pageNumber === 1) {
//         setOriginalData(result.data); // store main list
//         setFilteredData(result.data); // show main list
//       } else {
//         setOriginalData(prev => [...prev, ...result.data]);
//         setFilteredData(prev => [...prev, ...result.data]);
//       }

//       setPage(result.current_page + 1);
//       setLastPage(result.last_page);
//     } catch (error) {
//       console.error('Pagination fetch error:', error);
//     }

//     setLoading(false);
//     setRefreshing(false);
//     setInitialLoading(false);
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchData(1);
//     }, []),
//   );

//   useEffect(() => {
//   if (!searchQuery) {
//     setFilteredData(originalData);
//     return;
//   }

//   const lower = searchQuery.toLowerCase();

//   const filtered = originalData.filter((item: any) =>
//     item?.vendors?.name?.toLowerCase().includes(lower) ||
//     item?.vendors?.enterprise_detail?.enterprise_name
//       ?.toLowerCase()
//       .includes(lower)
//   );

//   setFilteredData(filtered);
// }, [searchQuery, originalData]);

// console.log('object',filteredData)
//   // Expose methods to parent
//   useImperativeHandle(ref, () => ({
//     removeItem: (id: number) => {
//       setData(prev => prev.filter((_, i) => i !== id));
//       console.log(id);
//     },
//     refresh: () => fetchData(1, true),
//   }));

//   const renderFooter = () =>
//     loading ? (
//       <ActivityIndicator
//         size="small"
//         color="#0000ff"
//         style={{ marginVertical: 16 }}
//       />
//     ) : null;

//   if (initialLoading) {
//     return <Loader visible={initialLoading} />;
//   }
//   // 🔹 Empty state
//   if (data.length === 0) {
//     return (
//       <View style={styles.emptyContainer}>
//         <VectorIcon
//           set="material"
//           name="move-to-inbox"
//           size={80}
//           color={COLORS.redAlpha}
//         />
//         <Text style={styles.emptyTitle}>No Data Found</Text>
//         <Text style={styles.emptySubtitle}>
//           Pull down to refresh or try again later
//         </Text>
//       </View>
//     );
//   }
//   return (
//     <FlatList
//       data={filteredData}
//       renderItem={renderItem}
//       keyExtractor={keyExtractor}
//       onEndReached={() => fetchData(page)}
//       onEndReachedThreshold={0.5}
//       ListFooterComponent={renderFooter}
//       refreshControl={
//         <RefreshControl
//           refreshing={refreshing}
//           onRefresh={() => fetchData(1, true)}
//         />
//       }
//       showsVerticalScrollIndicator={false}
//       showsHorizontalScrollIndicator={false}
//       contentContainerStyle={{ paddingBottom: 20 }}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   loader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 30,
//   },
//   emptyTitle: {
//     fontSize: 20,
//     fontWeight: '600',
//     marginTop: 10,
//     color: '#333',
//   },
//   emptySubtitle: {
//     fontSize: 14,
//     color: '#666',
//     marginTop: 5,
//     textAlign: 'center',
//   },
// });

// export const PaginatedList = forwardRef(PaginatedListInner) as <T>(
//   props: PaginatedListProps<T> & { ref?: React.Ref<PaginatedListRef> },
// ) => ReturnType<typeof PaginatedListInner>;

import React, {
  JSX,
  useEffect,
  useState,
  useImperativeHandle,
  forwardRef,
  useCallback,
} from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Loader from './Loader';
import { useFocusEffect } from '@react-navigation/native';
import VectorIcon from '../utils/VectorIcon';
import COLORS from './Colors';
import { get } from './axios';

interface PaginatedListProps<T> {
  endpoint: string;
  renderItem: ({ item }: { item: T }) => JSX.Element;
  keyExtractor: (item: T, index: number) => string;
  pageSize?: number;
  categoryIndex?: number;
  searchQuery?: string;
}

export type PaginatedListRef = {
  removeItem: (id: number) => void;
  refresh: () => void;
};

function PaginatedListInner<T>(
  {
    endpoint,
    renderItem,
    keyExtractor,
    pageSize = 10,
    categoryIndex,
    searchQuery = '',
  }: PaginatedListProps<T>,
  ref: React.Ref<PaginatedListRef>,
) {
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [originalData, setOriginalData] = useState<T[]>([]);
  const [filteredData, setFilteredData] = useState<T[]>([]);

  // Fetch API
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
      const result = response?.data?.data;
      if (isRefresh || pageNumber === 1) {
        setOriginalData(result.data);
        setFilteredData(result.data);
      } else {
        setOriginalData(prev => [...prev, ...result.data]);
        setFilteredData(prev => [...prev, ...result.data]);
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

  // Fetch first page on screen focus
  useFocusEffect(
    useCallback(() => {
      fetchData(1);
    }, []),
  );

  // 🔍 Local Search Filter
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q) {
      setFilteredData(originalData);
      return;
    }

    const filtered = originalData.filter((item: any) => {
      const name = item?.vendors?.name?.toLowerCase() || '';
      const company =
        item?.vendors?.enterprise_detail?.enterprise_name?.toLowerCase() || '';

      return name.includes(q) || company.includes(q);
    });

    setFilteredData(filtered);
  }, [searchQuery, originalData]);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    removeItem: (id: number) => {
      setOriginalData(prev => prev.filter((_, i) => i !== id));
      setFilteredData(prev => prev.filter((_, i) => i !== id));
    },
    refresh: () => fetchData(1, true),
  }));

  // Loader
  if (initialLoading) {
    return <Loader visible={initialLoading} />;
  }

  // Empty list check (FIXED)
  if (filteredData.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <VectorIcon
          set="material"
          name="move-to-inbox"
          size={80}
          color={COLORS.redAlpha}
        />
        <Text style={styles.emptyTitle}>No Data Found</Text>
        <Text style={styles.emptySubtitle}>Search again or refresh</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={filteredData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      onEndReached={() => fetchData(page)}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loading ? (
          <ActivityIndicator
            size="small"
            color="#0000ff"
            style={{ marginVertical: 16 }}
          />
        ) : null
      }
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => fetchData(1, true)}
        />
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
    color: '#333',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
});

export const PaginatedList = forwardRef(PaginatedListInner) as <T>(
  props: PaginatedListProps<T> & { ref?: React.Ref<PaginatedListRef> },
) => ReturnType<typeof PaginatedListInner>;
