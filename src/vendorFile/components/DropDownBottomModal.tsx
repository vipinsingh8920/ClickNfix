import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {
  View,
  Text,
  Modal,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import axios from 'axios';
import { get } from '../utils/network/Network';
import VectorIcon from '../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import colors from '../constants/colors';

export type ItemShape = { id: string | number; label: string };

export type DropDownBottomModalProps<T extends ItemShape = ItemShape> = {
  required?: boolean;
  apiUrl: string;
  value?: T[];
  defaultValue?: T[];
  onChange?: (items: T[]) => void;
  multiple?: boolean;
  perPage?: number;
  placeholder?: string;
  disabled?: boolean;
  idExtractor?: (item: T) => string | number;
  labelExtractor?: (item: T) => string;
  renderItem?: (args: {
    item: T;
    selected: boolean;
    onPress: () => void;
  }) => React.ReactElement;
  queryNames?: { page?: string; perPage?: string; search?: string };
  stylesOverride?: Partial<typeof styles>;
};

export type DropDownBottomModalRef = {
  open: () => void;
  close: () => void;
  clear: () => void;
  getSelected: () => ItemShape[];
};

const useDebouncedValue = (value: string, delay = 350) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
};

const DropDownBottomModal = forwardRef<
  DropDownBottomModalRef,
  DropDownBottomModalProps
>((props, ref) => {
  const {
    required,
    apiUrl,
    value,
    defaultValue = [],
    onChange,
    multiple = true,
    perPage = 20,
    placeholder = 'Select option',
    disabled = false,
    idExtractor = (i: ItemShape) => i.id,
    labelExtractor = (i: ItemShape) => i.label,
    renderItem,
    queryNames = { page: 'page', perPage: 'perPage', search: 'search' },
    stylesOverride,
  } = props as DropDownBottomModalProps;

  const s = useMemo(() => ({ ...styles, ...stylesOverride }), [stylesOverride]);

  const [visible, setVisible] = useState(false);
  const [items, setItems] = useState<ItemShape[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 400);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const isControlled = value !== undefined;
  const [internalSelected, setInternalSelected] =
    useState<ItemShape[]>(defaultValue);
  const selected = (isControlled ? value : internalSelected) || [];

  const buildUrl = useCallback(
    (p: number, q: string) => {
      const u = new URL(apiUrl);
      u.searchParams.set(queryNames.page || 'page', String(p));
      u.searchParams.set(queryNames.perPage || 'perPage', String(perPage));
      u.searchParams.set(queryNames.search || 'search', q);
      return u.toString();
    },
    [apiUrl, perPage, queryNames],
  );

  const fetchPage = useCallback(
    async (p: number, q: string, append = false) => {
      if (loading) return;
      setLoading(true);
      setError(null);
      try {
        const res = await get(buildUrl(p, q));

        const json = res.data.data;
        const data: ItemShape[] = json?.data || [];

        setItems(prev => (append ? [...prev, ...data] : data));

        if (typeof json?.total === 'number') {
          const total: number = json.total;
          const nextCount = (append ? items.length : 0) + data.length;
          setHasMore(nextCount < total);
        } else {
          setHasMore(data.length >= perPage);
        }
        setPage(p);
      } catch (e: any) {
        setError(e?.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    },
    [buildUrl, loading, perPage, items.length],
  );

  useEffect(() => {
    fetchPage(1, debouncedSearch, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, apiUrl]);

  useImperativeHandle(ref, () => ({
    open: () => setVisible(true),
    close: () => setVisible(false),
    clear: () => updateSelection([], true),
    getSelected: () => selected,
  }));

  const isSelected = useCallback(
    (item: ItemShape) =>
      selected.some(s => String(idExtractor(s)) === String(idExtractor(item))),
    [selected, idExtractor],
  );

  const updateSelection = useCallback(
    (next: ItemShape[], closeIfSingle = false) => {
      if (!isControlled) setInternalSelected(next);
      onChange?.(next);
      if (!multiple && closeIfSingle) setVisible(false);
    },
    [isControlled, onChange, multiple],
  );

  const toggleItem = useCallback(
    (item: ItemShape) => {
      if (multiple) {
        const exists = isSelected(item);
        const next = exists
          ? selected.filter(
              s => String(idExtractor(s)) !== String(idExtractor(item)),
            )
          : [...selected, item];
        updateSelection(next);
      } else {
        updateSelection([item], true);
      }
    },
    [multiple, selected, isSelected, updateSelection, idExtractor],
  );

  const selectedLabels = useMemo(
    () => selected.map(labelExtractor).join(', '),
    [selected, labelExtractor],
  );

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      fetchPage(nextPage, debouncedSearch, true);
    }
  }, [loading, hasMore, page, fetchPage, debouncedSearch]);

  const clearSelection = useCallback(
    () => updateSelection([]),
    [updateSelection],
  );

  const renderRow = useCallback(
    ({ item }: { item: ItemShape }) => {
      const selectedState = isSelected(item);
      if (renderItem)
        return renderItem({
          item,
          selected: selectedState,
          onPress: () => toggleItem(item),
        });
      return (
        <TouchableOpacity style={s.item} onPress={() => toggleItem(item)}>
          <Text style={s.itemLabel}>{labelExtractor(item)}</Text>
          {selectedState ? <Text accessibilityLabel="selected">✔︎</Text> : null}
        </TouchableOpacity>
      );
    },
    [toggleItem, isSelected, labelExtractor, renderItem, s.item, s.itemLabel],
  );

  const keyExtractor = useCallback(
    (it: ItemShape) => String(idExtractor(it)),
    [idExtractor],
  );

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.label}>
          {placeholder}
          {required && <Text style={styles.required}> *</Text>}
        </Text>

        <TouchableOpacity
          style={[s.textField, disabled && s.textFieldDisabled]}
          onPress={() => !disabled && setVisible(true)}
          activeOpacity={0.8}
        >
          <Text
            style={[s.textValue, !selected.length && s.placeholder]}
            numberOfLines={2}
          >
            {selected.length ? selectedLabels : placeholder}
          </Text>
        </TouchableOpacity>
      </View>
      {/* <TouchableOpacity
        style={[s.textField, disabled && s.textFieldDisabled]}
        onPress={() => !disabled && setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={[s.textValue, !selected.length && s.placeholder]} numberOfLines={2}>
          {selected.length ? selectedLabels : placeholder}
        </Text>
      </TouchableOpacity> */}

      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <View style={s.backdrop}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={s.sheetWrapper}
          >
            <View style={s.sheet}>
              <View style={s.handleContainer}>
                <View style={s.handle} />
              </View>

              <View style={s.headerRow}>
                <Text style={s.headerTitle}>Select</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {!!selected.length && (
                    <TouchableOpacity
                      style={s.headerBtn}
                      onPress={clearSelection}
                    >
                      <Text style={s.headerBtnText}>Clear</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={s.primaryBtn}
                    onPress={() => setVisible(false)}
                  >
                    <Text style={s.primaryBtnText}>Done</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TextInput
                placeholder="Search..."
                placeholderTextColor="#999"
                style={s.search}
                value={search}
                onChangeText={setSearch}
                autoCorrect={false}
                autoCapitalize="none"
              />

              <FlatList
                data={items}
                keyExtractor={keyExtractor}
                renderItem={renderRow}
                keyboardShouldPersistTaps="handled"
                onEndReached={loadMore}
                onEndReachedThreshold={0.45}
                ListEmptyComponent={
                  loading ? null : (
                    <View style={s.emptyWrap}>
                      <Text style={s.emptyText}>
                        {error ? `Error: ${error}` : 'No results'}
                      </Text>
                    </View>
                  )
                }
                ListFooterComponent={
                  loading ? (
                    <View style={s.footerLoading}>
                      <ActivityIndicator />
                      <Text style={s.loadingText}>Loading...</Text>
                    </View>
                  ) : null
                }
                style={{ flexGrow: 0 }}
                contentContainerStyle={{ paddingBottom: 12 }}
                nestedScrollEnabled
              />
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
});

export default DropDownBottomModal;

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: {
    color: colors.secondary,
    marginBottom: 6,
    fontWeight: '500',
    fontSize: responsiveFontSize(2.2),
  },
  textField: {
    borderWidth: 1,
    borderColor: colors.gray,
    padding: 16,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  textFieldDisabled: { opacity: 0.6 },
  textValue: { color: '#111827', fontSize: 16 },
  placeholder: { color: '#9CA3AF' },

  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  sheetWrapper: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '75%',
    paddingBottom: 8,
  },
  handleContainer: { alignItems: 'center', paddingTop: 8 },
  handle: { width: 44, height: 5, borderRadius: 3, backgroundColor: '#E5E7EB' },

  headerRow: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  headerBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  headerBtnText: { color: '#111827', fontWeight: '600' },
  primaryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#2563EB',
  },
  primaryBtnText: { color: '#FFF', fontWeight: '700' },

  search: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 12,
    marginBottom: 8,
    fontSize: 16,
  },
  item: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemLabel: { flex: 1, fontSize: 16, color: '#111827' },

  emptyWrap: { padding: 18, alignItems: 'center' },
  emptyText: { color: '#6B7280' },
  footerLoading: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  required: {
    color: colors.danger,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray,
    paddingHorizontal: 12,
  },
  loadingText: { marginTop: 6, color: '#6B7280' },
});
