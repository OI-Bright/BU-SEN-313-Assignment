# ScrollView vs FlatList Performance Comparison

## 1. Introduction

This project compares React Native's `ScrollView` and `FlatList` by rendering 1,000 items in each component to evaluate their scrolling performance, rendering behaviour and memory usage.

## 2. Implementation

- **ScrollView:** Used JavaScript's `map()` method to render all 1,000 items simultaneously inside a ScrollView.
- **FlatList:** Used the `data`, `renderItem` and `keyExtractor` props to display the same 1,000 items using virtualization.

## 3. Performance Testing

Both components were tested using the same device and dataset. React Native's Performance Monitor or the device's frame rate overlay was used to observe:

- Scrolling smoothness.
- Frame rate (FPS).
- Initial rendering speed.
- Memory usage.

## 4. Comparison

| Feature         | ScrollView        | FlatList                |
| --------------- | ----------------- | ----------------------- |
| Rendering       | Renders all items | Renders items as needed |
| Virtualization  | No                | Yes                     |
| Memory usage    | Generally higher  | Generally lower         |
| Initial loading | Generally slower  | Generally faster        |
| Large datasets  | Less efficient    | More efficient          |

## 5. Observations

**ScrollView:**

- Renders all 1,000 items at once.
- Uses more memory.
- May experience slower scrolling with large datasets.

**FlatList:**

- Renders items within its rendering window.
- Uses memory more efficiently.
- Generally provides smoother scrolling for large datasets.

## 6. Conclusion

FlatList is generally better suited for large datasets because of its virtualization feature, which reduces unnecessary rendering and memory consumption.

ScrollView is more suitable for smaller lists where rendering all items simultaneously does not significantly affect performance.

## 7. Technologies Used

- React Native
- Expo
- TypeScript
- ScrollView
- FlatList
