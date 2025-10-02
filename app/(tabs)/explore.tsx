import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import {
	ScrollView,
	StyleSheet,
	Text,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface Statistic {
	id: string
	title: string
	value: string
	icon: keyof typeof Ionicons.glyphMap
	color: string
	gradient: string[]
}

interface Tip {
	id: string
	title: string
	description: string
	icon: keyof typeof Ionicons.glyphMap
	color: string
}

export default function ExploreScreen() {

	const statistics: Statistic[] = [
		{
			id: '1',
			title: 'Сэкономлено за месяц',
			value: '₸4,320',
			icon: 'trending-up',
			color: '#48bb78',
			gradient: ['#48bb78', '#38a169'],
		},
		{
			id: '2',
			title: 'Количество покупок',
			value: '47',
			icon: 'bag-check',
			color: '#4a90e2',
			gradient: ['#4a90e2', '#357abd'],
		},
		{
			id: '3',
			title: 'Лучшая скидка',
			value: '35%',
			icon: 'pricetag',
			color: '#f56565',
			gradient: ['#f56565', '#e53e3e'],
		},
		{
			id: '4',
			title: 'Любимый магазин',
			value: 'Magnum',
			icon: 'storefront',
			color: '#9f7aea',
			gradient: ['#9f7aea', '#805ad5'],
		},
	]

	const savingsTips: Tip[] = [
		{
			id: '1',
			title: 'Покупай по списку',
			description: 'Составляй список покупок заранее, чтобы не покупать лишнего',
			icon: 'list',
			color: '#4a90e2',
		},
		{
			id: '2',
			title: 'Сравнивай цены',
			description: 'Проверяй цены в разных магазинах перед покупкой',
			icon: 'scale',
			color: '#48bb78',
		},
		{
			id: '3',
			title: 'Покупай оптом',
			description: 'Крупные упаковки часто выгоднее',
			icon: 'cube',
			color: '#f56565',
		},
		{
			id: '4',
			title: 'Следи за акциями',
			description: 'Подпишись на уведомления о скидках',
			icon: 'notifications',
			color: '#9f7aea',
		},
	]

	const StatCard: React.FC<{ stat: Statistic }> = ({ stat }) => (
		<LinearGradient colors={stat.gradient} style={styles.statCard}>
			<View style={styles.statContent}>
				<Ionicons name={stat.icon} size={28} color='#fff' />
				<View style={styles.statTextContainer}>
					<Text style={styles.statValue}>{stat.value}</Text>
					<Text style={styles.statTitle}>{stat.title}</Text>
				</View>
			</View>
		</LinearGradient>
	)

	const TipCard: React.FC<{ tip: Tip }> = ({ tip }) => (
		<View style={styles.tipCard}>
			<View style={[styles.tipIconContainer, { backgroundColor: tip.color }]}>
				<Ionicons name={tip.icon} size={24} color='#fff' />
			</View>
			<View style={styles.tipContent}>
				<Text style={styles.tipTitle}>{tip.title}</Text>
				<Text style={styles.tipDescription}>{tip.description}</Text>
			</View>
		</View>
	)

	return (
		<SafeAreaView style={styles.container}>
			<LinearGradient
				colors={['#f8fafc', '#e2e8f0']}
				style={styles.backgroundGradient}
			/>

			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>Аналитика и советы</Text>
				<Text style={styles.headerSubtitle}>Улучшай свои навыки экономии</Text>
			</View>

			<ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
				{/* Statistics Section */}
				<Text style={styles.sectionTitle}>📈 Ваша статистика</Text>
				<View style={styles.statsGrid}>
					{statistics.map(stat => (
						<StatCard key={stat.id} stat={stat} />
					))}
				</View>

				{/* Tips Section */}
				<Text style={styles.sectionTitle}>💡 Советы по экономии</Text>
				<View style={styles.tipsContainer}>
					{savingsTips.map(tip => (
						<TipCard key={tip.id} tip={tip} />
					))}
				</View>

				{/* Achievement Section */}
				<LinearGradient
					colors={['#667eea', '#764ba2']}
					style={styles.achievementCard}
				>
					<View style={styles.achievementContent}>
						<Ionicons name='trophy' size={32} color='#ffd700' />
						<View style={styles.achievementText}>
							<Text style={styles.achievementTitle}>🏆 Мастер экономии</Text>
							<Text style={styles.achievementDescription}>
								Вы сэкономили больше ₸4000 в этом месяце!
							</Text>
						</View>
					</View>
				</LinearGradient>
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		position: 'relative',
	},
	backgroundGradient: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		zIndex: -1,
	},
	header: {
		paddingHorizontal: 20,
		paddingVertical: 20,
		backgroundColor: 'rgba(255,255,255,0.95)',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	headerTitle: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#333',
		marginBottom: 4,
	},
	headerSubtitle: {
		fontSize: 16,
		color: '#666',
	},
	content: {
		flex: 1,
		paddingHorizontal: 20,
	},
	sectionTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		color: '#333',
		marginTop: 20,
		marginBottom: 16,
	},
	statsGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		marginBottom: 20,
	},
	statCard: {
		width: '48%',
		borderRadius: 16,
		marginBottom: 12,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 8,
		elevation: 6,
	},
	statContent: {
		padding: 20,
		alignItems: 'center',
	},
	statTextContainer: {
		marginTop: 12,
		alignItems: 'center',
	},
	statValue: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#fff',
		marginBottom: 4,
	},
	statTitle: {
		fontSize: 12,
		color: '#fff',
		opacity: 0.9,
		textAlign: 'center',
	},
	tipsContainer: {
		marginBottom: 20,
	},
	tipCard: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#fff',
		padding: 16,
		borderRadius: 12,
		marginBottom: 12,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 4,
		elevation: 3,
	},
	tipIconContainer: {
		width: 48,
		height: 48,
		borderRadius: 24,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 16,
	},
	tipContent: {
		flex: 1,
	},
	tipTitle: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#333',
		marginBottom: 4,
	},
	tipDescription: {
		fontSize: 14,
		color: '#666',
		lineHeight: 20,
	},
	achievementCard: {
		borderRadius: 16,
		marginBottom: 20,
		shadowColor: '#667eea',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 8,
	},
	achievementContent: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 20,
	},
	achievementText: {
		flex: 1,
		marginLeft: 16,
	},
	achievementTitle: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#fff',
		marginBottom: 6,
	},
	achievementDescription: {
		fontSize: 14,
		color: '#fff',
		opacity: 0.9,
		lineHeight: 20,
	},
});
