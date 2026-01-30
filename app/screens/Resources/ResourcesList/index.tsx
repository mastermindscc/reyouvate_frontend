import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, {FC, useCallback, useEffect, useState} from 'react';
import {AppHeader, AppImage, AppLabel, AppView} from '@global-components';
import {useLazyGetResourcesQuery} from '@redux/resources-api-slice';
import styles from './styles';
import {SPACING} from '@theme';
import {navigate} from '@navigation-utils';
import {RouteNames} from '@utils';
import {useText} from '@localization';
import {ChatEmpty} from '@components';
import ChatPrompts from '../../../components/Chat/ChatPrompts';
import {
  ASSIATANTS,
  PromptType,
} from '../../../components/Chat/ChatEmpty/assitants';

const PAGE_LIMIT = 10;

interface ResourceListProps {
  onPromptPress?: (propmp: PromptType) => void;
}
const ResourcesList: FC<ResourceListProps> = ({onPromptPress}) => {
  const [page, setPage] = useState(1);
  const [resources, setResources] = useState<Resource[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const {TEXT} = useText();
  const [triggerGetResources, {data, isFetching, isLoading, error}] =
    useLazyGetResourcesQuery({refetchOnReconnect: true});
  const [totalCount, setTotalCount] = useState<number>(0);
  useEffect(() => {
    fetchResources(page);
  }, []);

  const fetchResources = async (pageToFetch: number) => {
    try {
      const res = await triggerGetResources({
        page: pageToFetch,
        limit: PAGE_LIMIT,
      }).unwrap();
      setTotalCount(res?.count || 0);
      const newItems = res?.data ?? [];

      if (newItems?.length > 0) {
        setResources(prev =>
          pageToFetch === 1 ? newItems : [...prev, ...newItems],
        );
      }

      setHasMore(resources.length <= totalCount); // if less, no more pages
    } catch (e) {
      console.error('Failed to fetch:', e);
      setHasMore(false);
    }
  };

  const handleLoadMore = () => {
    if (!isFetching && hasMore && resources?.length < totalCount) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchResources(nextPage);
    }
  };

  const handleRefresh = () => {
    setPage(1);
    fetchResources(1);
  };

  const listHeaderComponent = () => {
    return (
      <View style={styles.headerContainer}>
        <AppImage imageContainerStyle={styles.headerImage} />
        <AppLabel
          text={TEXT.FEARLESS_CODE_RESOURCES.toUpperCase()}
          textStyle={styles.headerText}
        />
      </View>
      // <View>
      //   <ChatPrompts
      //     DATA={ASSIATANTS()}
      //     headingTitle={TEXT.SELECT_AN_ASSISTANT}
      //     onPromptPress={onPromptPress ? onPromptPress : () => {}}
      //   />
      // </View>
    );
  };

  const renderItem = useCallback(({item}: {item: Resource}) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigate(RouteNames.RESOURCES_VIEW, {
            link: item?.type === 'link' ? item?.link : item?.file,
            type: item?.type,
          })
        }
        style={styles.container}>
        <AppImage
          uri={item?.thumbnail}
          imageContainerStyle={styles.imageStyle}
          resizeMode="stretch"
        />
        <AppLabel
          text={
            item?.name || item?.file?.substring(item?.file.lastIndexOf('/') + 1)
          }
          textStyle={styles.textStyle}
        />
      </TouchableOpacity>
    );
  }, []);

  return (
    <AppView>
      <AppHeader isLeftIcon={true} title={TEXT.RESOURCES} />
      <FlatList
        data={resources}
        keyExtractor={item => item.uuid}
        renderItem={renderItem}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        numColumns={2}
        contentContainerStyle={{
          gap: SPACING.custom(20),
          paddingBottom: SPACING.l,
        }}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          // gap: SPACING.custom(12),
        }}
        refreshing={isFetching && page === 1}
        onRefresh={handleRefresh}
        ListHeaderComponent={listHeaderComponent}
        ListFooterComponent={
          isFetching && page > 1 ? (
            <ActivityIndicator style={{marginVertical: 20}} />
          ) : null
        }
        ListEmptyComponent={
          !isFetching && !resources.length ? (
            <AppLabel
              textAlign="center"
              text={TEXT.FEARLESS_CODE_RESOURCE_MESSAGE}
              textStyle={{paddingVertical: SPACING.l}}
            />
          ) : null
        }
        showsVerticalScrollIndicator={false}
        style={{paddingTop: SPACING.s}}
      />
    </AppView>
  );
};

export default ResourcesList;
