import React, { useState, useRef } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Colors } from '../../utils/Colors';
import fonts from '../../utils/fontConstants';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    image: require('../../assets/images/pizza.png'),
    title: 'Order For Food',
    description:
      'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
  {
    id: '2',
    image: require('../../assets/images/cake.png'),
    title: 'Easy Payment',
    description:
      'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
  {
    id: '3',
    image: require('../../assets/images/coffe.png'),
    title: 'Fast Delivery',
    description:
      'Lorem ipsum dolor sit amet, conse ctetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
  },
];

export default function Onboarding() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      // Navigate to main app
      navigation.navigate('Login');
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const renderSlide = ({
    item,
    index,
  }: {
    item: (typeof slides)[0];
    index: number;
  }) => {
    const isLast = index === slides.length - 1;

    return (
      <View style={styles.slide}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image
            source={item.image}
            style={styles.heroImage}
            resizeMode="cover"
          />
          {/* Skip button */}
          {!isLast && (
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
              <Text style={styles.skipText}>Skip ›</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Bottom Card */}
        <View style={styles.card}>
          {/* Title */}
          <Text style={styles.title}>{item.title}</Text>

          {/* Description */}
          <Text style={styles.description}>{item.description}</Text>

          {/* Dots */}
          <View style={styles.dotsContainer}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === index ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          {/* Button */}
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>
              {isLast ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        scrollEventThrottle={16}
      />
    </SafeAreaView>
  );
}

const CARD_HEIGHT = height * 0.42;
const IMAGE_HEIGHT = height - CARD_HEIGHT;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  slide: {
    width,
    height,
    backgroundColor: Colors.white,
  },

  // Image Section
  imageContainer: {
    width: '100%',
    height: IMAGE_HEIGHT,
    overflow: 'hidden',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  skipButton: {
    position: 'absolute',
    top: 52,
    right: 20,
  },
  skipText: {
    color: Colors.orangecolor,
    fontSize: 16,
    fontFamily: fonts.semiBold,
  },

  // Card Section
  card: {
    flex: 1,
    backgroundColor: '#FFF8F5',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    paddingHorizontal: 32,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },

  iconText: {
    fontSize: 28,
  },

  // Text
  title: {
    fontSize: 26,
    fontFamily: fonts.bold,
    color: Colors.orangecolor,
    marginVertical: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: Colors.textColor,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },

  // Dots
  dotsContainer: {
    flexDirection: 'row',
    marginTop: 24,
    marginBottom: 24,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  activeDot: {
    width: 28,
    backgroundColor: Colors.orangecolor,
  },
  inactiveDot: {
    width: 20,
    backgroundColor: Colors.lightOrange,
  },

  // Button
  button: {
    backgroundColor: Colors.orangecolor,
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 48,
    width: '80%',
    alignItems: 'center',
    shadowColor: Colors.orangecolor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    fontFamily: fonts.bold,
    letterSpacing: 0.3,
  },
});
