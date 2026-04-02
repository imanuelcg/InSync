import { FlatList, Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";

import { YOU } from "../insync/config";
import { FeedPost } from "./components/FeedPost";
import { NewPostSheet } from "./components/NewPostSheet";
import { useFeedState } from "./hooks/useFeedState";

export function WallFeed() {
  const feed = useFeedState();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>
          Our <Text style={{ color: YOU.main }}>Wall</Text>
        </Text>
        <Pressable style={styles.postButton} onPress={feed.openNewPost}>
          <Text style={styles.postButtonText}>+ Post</Text>
        </Pressable>
      </View>

      {/* Feed */}
      <FlatList
        data={feed.posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FeedPost
            post={item}
            authorConfig={feed.authorConfig(item.author)}
            relativeTime={feed.relativeTime}
            onLike={feed.toggleLike}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🖼️</Text>
            <Text style={styles.emptyText}>No posts yet</Text>
            <Text style={styles.emptySubtext}>Be the first to share something</Text>
          </View>
        }
      />

      <NewPostSheet
        visible={feed.showNewPost}
        onClose={feed.closeNewPost}
        onSubmit={feed.submitPost}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F4",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EAE5DC",
  },
  brand: {
    fontSize: 26,
    fontWeight: "700",
    color: "#18130F",
    fontFamily: "Georgia",
  },
  postButton: {
    backgroundColor: YOU.main,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
  },
  postButtonText: {
    color: "white",
    fontSize: 13,
    fontWeight: "700",
  },
  list: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  empty: {
    alignItems: "center",
    marginTop: 80,
    gap: 8,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#18130F",
  },
  emptySubtext: {
    fontSize: 13,
    color: "#AAA",
  },
});
