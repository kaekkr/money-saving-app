import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useState } from 'react'
import {
	Alert,
	FlatList,
	RefreshControl,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { products } from '../../data/products'
import { Product, ProductDetail } from '../../types/product'

export default function OtherProductsScreen() {
	const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
	const [refreshing, setRefreshing] = useState(false)

	// Filter only non-essential products
	const nonEssentialProducts = products.filter(product => !product.isEssential)

	const onRefresh = () => {
		setRefreshing(true)
		setTimeout(() => setRefreshing(false), 1500)
	}

	const toggleExpanded = (productId: string) => {
		const newExpanded = new Set(expandedItems)
		if (newExpanded.has(productId)) {
			newExpanded.delete(productId)
		} else {
			newExpanded.add(productId)
		}
		setExpandedItems(newExpanded)
	}

	const handleAddToCart = (product: Product, item: ProductDetail) => {
		Alert.alert(
			'✅ Добавлено в корзину',
			`${product.name} - ${item.brand}\n💰 Экономия: ₸${
				item.price - item.salePrice
			}`,
			[{ text: 'Отлично!' }]
		)
	}

	const renderSubProduct = (product: Product, item: ProductDetail) => (
		<TouchableOpacity
			key={item.id}
			style={styles.subProductCard}
			onPress={() => handleAddToCart(product, item)}
			activeOpacity={0.8}
		>
			<View style={styles.subProductHeader}>
				<View style={styles.subProductInfo}>
					<Text style={styles.subProductName}>{item.brand}</Text>
					<Text style={styles.subProductDescription}>{item.name}</Text>
					<View style={styles.locationContainer}>
						<Ionicons name='location-outline' size={14} color='#666' />
						<Text style={styles.locationText}>
							{item.location.distance} км • {item.location.address}
						</Text>
					</View>
					{item.expiryDate && (
						<View style={styles.expiryContainer}>
							<Ionicons name='calendar-outline' size={14} color='#666' />
							<Text style={styles.expiryText}>
								До: {new Date(item.expiryDate).toLocaleDateString('ru-RU')}
							</Text>
						</View>
					)}
				</View>
				<View style={styles.priceSection}>
					<View
						style={[styles.storeBadge, { backgroundColor: item.storeColor }]}
					>
						<Text style={styles.storeBadgeText}>{item.store}</Text>
					</View>
					<Text style={styles.originalPrice}>₸{item.price}</Text>
					<Text style={styles.salePrice}>₸{item.salePrice}</Text>
					<View style={styles.discountBadge}>
						<Text style={styles.discountText}>-{item.discount}%</Text>
					</View>
					{!item.inStock && (
						<View style={styles.outOfStockBadge}>
							<Text style={styles.outOfStockText}>Нет в наличии</Text>
						</View>
					)}
				</View>
			</View>
		</TouchableOpacity>
	)

	const renderProduct = ({ item }: { item: Product }) => {
		const isExpanded = expandedItems.has(item.id)
		const bestDeal = item.subProducts.reduce((best, current) =>
			current.discount > best.discount ? current : best
		)

		return (
			<View style={styles.productContainer}>
				<TouchableOpacity
					style={styles.productCard}
					onPress={() => toggleExpanded(item.id)}
					activeOpacity={0.7}
				>
					<LinearGradient
						colors={['#ffffff', '#f8fafc']}
						style={styles.cardGradient}
					>
						<View style={styles.productHeader}>
							<View style={styles.productMainInfo}>
								<Text style={styles.productEmoji}>{item.emoji}</Text>
								<View style={styles.productTextInfo}>
									<Text style={styles.productName}>{item.name}</Text>
									<Text style={styles.productCount}>
										{item.subProducts.length} предложений
									</Text>
									<Text style={styles.bestDealText}>
										Лучшая скидка: {bestDeal.discount}%
									</Text>
								</View>
							</View>
							<View style={styles.expandIconContainer}>
								<Ionicons
									name={isExpanded ? 'chevron-up' : 'chevron-down'}
									size={24}
									color='#9f7aea'
								/>
							</View>
						</View>
					</LinearGradient>
				</TouchableOpacity>

				{isExpanded && (
					<View style={styles.subProductsContainer}>
						{item.subProducts.map(subProduct =>
							renderSubProduct(item, subProduct)
						)}
					</View>
				)}
			</View>
		)
	}

	return (
		<SafeAreaView style={styles.container}>
			<LinearGradient
				colors={['#f8fafc', '#e2e8f0']}
				style={styles.backgroundGradient}
			/>

			{/* Header */}
			<View style={styles.header}>
				<View>
					<Text style={styles.headerTitle}>Другие продукты</Text>
					<Text style={styles.headerSubtitle}>Напитки, снеки и сладости</Text>
				</View>
				<TouchableOpacity style={styles.filterButton}>
					<Ionicons name='filter-outline' size={24} color='#333' />
				</TouchableOpacity>
			</View>

			{/* Products List */}
			<FlatList
				data={nonEssentialProducts}
				renderItem={renderProduct}
				keyExtractor={item => item.id}
				contentContainerStyle={styles.listContent}
				showsVerticalScrollIndicator={false}
				refreshControl={
					<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
				}
			/>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	backgroundGradient: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingVertical: 15,
		backgroundColor: '#fff',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	headerTitle: {
		fontSize: 22,
		fontWeight: 'bold',
		color: '#333',
	},
	headerSubtitle: {
		fontSize: 14,
		color: '#666',
		marginTop: 2,
	},
	filterButton: {
		padding: 8,
	},
	listContent: {
		paddingHorizontal: 20,
		paddingTop: 15,
		paddingBottom: 100,
	},
	productContainer: {
		marginBottom: 12,
	},
	productCard: {
		borderRadius: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 4,
		elevation: 3,
		backgroundColor: '#fff',
		overflow: 'hidden',
	},
	cardGradient: {
		padding: 16,
	},
	productHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	productMainInfo: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	productEmoji: {
		fontSize: 36,
		marginRight: 12,
	},
	productTextInfo: {
		flex: 1,
	},
	productName: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#333',
	},
	productCount: {
		fontSize: 14,
		color: '#666',
		marginTop: 2,
	},
	bestDealText: {
		fontSize: 12,
		color: '#48bb78',
		marginTop: 2,
		fontWeight: '600',
	},
	expandIconContainer: {
		padding: 4,
	},
	subProductsContainer: {
		marginTop: 8,
		marginLeft: 20,
		marginRight: 0,
	},
	subProductCard: {
		backgroundColor: '#fff',
		borderRadius: 12,
		padding: 14,
		marginBottom: 8,
		marginRight: 20,
		borderLeftWidth: 3,
		borderLeftColor: '#9f7aea',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 2,
	},
	subProductHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
	},
	subProductInfo: {
		flex: 1,
		marginRight: 12,
	},
	subProductName: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#333',
	},
	subProductDescription: {
		fontSize: 14,
		color: '#666',
		marginTop: 2,
	},
	locationContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 6,
	},
	locationText: {
		fontSize: 12,
		color: '#666',
		marginLeft: 4,
	},
	expiryContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 4,
	},
	expiryText: {
		fontSize: 12,
		color: '#666',
		marginLeft: 4,
	},
	priceSection: {
		alignItems: 'flex-end',
	},
	storeBadge: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 8,
		marginBottom: 8,
	},
	storeBadgeText: {
		color: '#fff',
		fontSize: 11,
		fontWeight: 'bold',
	},
	originalPrice: {
		fontSize: 13,
		color: '#999',
		textDecorationLine: 'line-through',
	},
	salePrice: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#333',
		marginVertical: 2,
	},
	discountBadge: {
		backgroundColor: '#48bb78',
		paddingHorizontal: 8,
		paddingVertical: 3,
		borderRadius: 10,
		marginTop: 4,
	},
	discountText: {
		color: '#fff',
		fontSize: 11,
		fontWeight: 'bold',
	},
	outOfStockBadge: {
		backgroundColor: '#f56565',
		paddingHorizontal: 8,
		paddingVertical: 3,
		borderRadius: 10,
		marginTop: 4,
	},
	outOfStockText: {
		color: '#fff',
		fontSize: 10,
		fontWeight: 'bold',
	},
})