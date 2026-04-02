import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export function FeedPost({ post, authorConfig, relativeTime, onLike }) {
  const liked = post.likes.includes("you");

  return (
    <View style={styles.card}>
      {/* Author row */}
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: authorConfig.bg, borderColor: `${authorConfig.main}30` }]}>
          <Text style={[styles.avatarText, { color: authorConfig.main }]}>
            {authorConfig.name[0]}
          </Text>
        </View>
        <View style={styles.authorInfo}>
          <Text style={[styles.authorName, { color: authorConfig.main }]}>{authorConfig.name}</Text>
          <Text style={styles.timestamp}>{relativeTime(post.timestamp)}</Text>
        </View>
      </View>

      {/* Image */}
      {post.imageUri && (
        <Image source={{ uri: post.imageUri }} style={styles.image} resizeMode="cover" />
      )}

      {/* Caption + like */}
      <View style={styles.footer}>
        {post.caption ? <Text style={styles.caption}>{post.caption}</Text> : null}
        <Pressable style={styles.likeRow} onPress={() => onLike(post.id)}>
          <Text style={styles.likeIcon}>{liked ? "❤️" : "🤍"}</Text>
          {post.likes.length > 0 && (
            <Text style={[styles.likeCount, liked && { color: "#E0435A" }]}>
              {post.likes.length}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#18130F",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 15,
    fontWeight: "700",
  },
  authorInfo: {
    gap: 2,
  },
  authorName: {
    fontSize: 14,
    fontWeight: "700",
  },
  timestamp: {
    fontSize: 11,
    color: "#AAA",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#F0EBE3",
  },
  footer: {
    padding: 14,
    gap: 10,
  },
  caption: {
    fontSize: 14,
    color: "#2C2520",
    lineHeight: 20,
  },
  likeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  likeIcon: {
    fontSize: 20,
  },
  likeCount: {
    fontSize: 13,
    fontWeight: "600",
    color: "#AAA",
  },
});
