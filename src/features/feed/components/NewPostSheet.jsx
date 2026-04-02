import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Image, Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { YOU } from "../../insync/config";

export function NewPostSheet({ visible, onClose, onSubmit }) {
  const [caption, setCaption] = useState("");
  const [imageUri, setImageUri] = useState(null);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  function handleSubmit() {
    if (!caption.trim() && !imageUri) return;
    onSubmit({ caption: caption.trim(), imageUri });
    setCaption("");
    setImageUri(null);
  }

  function handleClose() {
    setCaption("");
    setImageUri(null);
    onClose();
  }

  const canSubmit = caption.trim().length > 0 || imageUri !== null;

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={handleClose}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={styles.dismissArea} onPress={() => { Keyboard.dismiss(); handleClose(); }} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>New post</Text>

          {/* Photo picker */}
          <Pressable style={styles.photoButton} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoIcon}>📷</Text>
                <Text style={styles.photoLabel}>Add photo</Text>
              </View>
            )}
          </Pressable>

          {/* Caption input */}
          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Write a caption..."
            placeholderTextColor="#BBB"
            multiline
            style={styles.input}
          />

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable style={styles.cancelButton} onPress={handleClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.submitButton, { backgroundColor: canSubmit ? YOU.main : "#DDD" }]}
              onPress={handleSubmit}
              disabled={!canSubmit}
            >
              <Text style={styles.submitText}>Post</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
  },
  dismissArea: {
    flex: 1,
    backgroundColor: "rgba(10,5,0,0.35)",
  },
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
    gap: 14,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E0DCD4",
    alignSelf: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#18130F",
    fontFamily: "Georgia",
  },
  photoButton: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#E0DCD4",
    borderStyle: "dashed",
  },
  photoPlaceholder: {
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FAF8F4",
  },
  photoIcon: {
    fontSize: 28,
  },
  photoLabel: {
    fontSize: 13,
    color: "#AAA",
    fontWeight: "500",
  },
  preview: {
    width: "100%",
    height: 220,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E0DCD4",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: "#18130F",
    minHeight: 80,
    textAlignVertical: "top",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0DCD4",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 14,
    color: "#888",
    fontWeight: "500",
  },
  submitButton: {
    flex: 2,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  submitText: {
    fontSize: 14,
    color: "white",
    fontWeight: "700",
  },
});
