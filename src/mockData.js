// Локальные товары от местных мастеров и производителей
export const products = [
	{
		id: 1,
		name: 'Керамическая кружка с ручной росписью',
		brand: "Мастерская 'Гончарный круг'",
		price: 2500,
		rating: 4.9,
		reviewsCount: 45,
		questionsCount: 12,
		color: 'белый с синей росписью',
		type: 'Керамика',
		material: 'керамика',
		madeIn: 'Москва',
		artisan: 'Иван Петров',
		description:
			'Уникальная керамическая кружка ручной работы. Каждая кружка расписывается вручную, что делает её эксклюзивной. Подходит для посудомоечной машины.',
		releaseDate: '2024-03-15',
		popularity: 95,
		images: [
			'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=800&h=600&fit=crop'
		],
		reviews: [
			{
				id: 1,
				author: 'Анна Смирнова',
				date: '2024-03-20',
				rating: 5,
				text: 'Прекрасная кружка! Качество на высоте, роспись очень красивая. Пью из неё кофе каждое утро с удовольствием.'
			},
			{
				id: 2,
				author: 'Михаил Козлов',
				date: '2024-03-18',
				rating: 4,
				text: 'Хорошая работа, но ручка могла бы быть чуть удобнее.'
			}
		],
		sellerId: 'artisan1@local.ru',
		status: 'active'
	},
	{
		id: 2,
		name: 'Деревянная разделочная доска из дуба',
		brand: "Студия 'Деревянное дело'",
		price: 3200,
		rating: 4.8,
		reviewsCount: 32,
		questionsCount: 8,
		color: 'натуральное дерево',
		type: 'Деревянные изделия',
		material: 'дерево',
		madeIn: 'Ярославль',
		artisan: 'Сергей Иванов',
		description:
			'Массивная разделочная доска из натурального дуба. Обработана пищевым маслом. Идеально подходит для нарезки овощей, мяса и хлеба.',
		releaseDate: '2024-03-10',
		popularity: 88,
		images: [
			'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1587354947818-31d558d5d4ec?w=800&h=600&fit=crop'
		],
		reviews: [
			{
				id: 1,
				author: 'Ольга Васнецова',
				date: '2024-03-12',
				rating: 5,
				text: 'Отличное качество! Дуб очень плотный, не впитывает запахи. Пользуемся уже месяц - как новая.'
			}
		],
		sellerId: 'woodmaster@local.ru',
		status: 'active'
	},
	{
		id: 3,
		name: 'Вязаный шерстяной плед',
		brand: "Мастерская 'Теплые руки'",
		price: 8900,
		rating: 4.7,
		reviewsCount: 28,
		questionsCount: 5,
		color: 'серый меланж',
		type: 'Текстиль',
		material: 'текстиль',
		madeIn: 'Вологда',
		artisan: 'Мария Сидорова',
		description:
			'Теплый вязаный плед из натуральной овечьей шерсти. Ручная работа. Размер 150х200 см. Идеально подходит для холодных вечеров.',
		releaseDate: '2024-02-28',
		popularity: 85,
		images: [
			'https://images.unsplash.com/photo-1595008660012-3e7b4d46f551?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop'
		],
		reviews: [],
		sellerId: 'knitting@local.ru',
		status: 'sold'
	},
	{
		id: 4,
		name: 'Кожаный ремень ручной работы',
		brand: "Мастерская 'Кожаный двор'",
		price: 5400,
		rating: 4.9,
		reviewsCount: 41,
		questionsCount: 9,
		color: 'коричневый',
		type: 'Кожаные изделия',
		material: 'кожа',
		madeIn: 'Казань',
		artisan: 'Алексей Кожевников',
		description:
			'Ремень из натуральной кожи телёнка. Фурнитура - латунь. Длина регулируется, возможна индивидуальная гравировка.',
		releaseDate: '2024-03-05',
		popularity: 92,
		images: [
			'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&h=600&fit=crop'
		],
		reviews: [
			{
				id: 1,
				author: 'Дмитрий Волков',
				date: '2024-03-15',
				rating: 5,
				text: 'Отличный ремень! Кожа качественная, фурнитура надёжная. Носить приятно.'
			}
		],
		sellerId: 'leather@local.ru',
		status: 'active'
	},
	{
		id: 5,
		name: 'Стеклянная ваза в технике фьюзинг',
		brand: "Студия 'Стеклянный сад'",
		price: 12500,
		rating: 4.6,
		reviewsCount: 19,
		questionsCount: 4,
		color: 'синий, зелёный',
		type: 'Стекло',
		material: 'стекло',
		madeIn: 'Санкт-Петербург',
		artisan: 'Елена Стекольщикова',
		description:
			'Уникальная ваза, созданная в технике фьюзинг. Каждый экземпляр уникален. Высота 35 см, диаметр 20 см.',
		releaseDate: '2024-03-01',
		popularity: 78,
		images: [
			'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop'
		],
		reviews: [],
		sellerId: 'glassart@local.ru',
		status: 'pending'
	},
	{
		id: 6,
		name: 'Кованая подставка для книг',
		brand: "Кузница 'Огненный металл'",
		price: 7800,
		rating: 4.8,
		reviewsCount: 23,
		questionsCount: 6,
		color: 'чёрный металл',
		type: 'Металл',
		material: 'металл',
		madeIn: 'Тула',
		artisan: 'Андрей Кузнецов',
		description:
			'Кованая подставка для книг в винтажном стиле. Устойчивая конструкция, выдерживает до 15 кг книг.',
		releaseDate: '2024-02-20',
		popularity: 82,
		images: [
			'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&h=600&fit=crop'
		],
		reviews: [
			{
				id: 1,
				author: 'Ирина Морозова',
				date: '2024-03-10',
				rating: 4,
				text: 'Красивая и прочная подставка. Отлично вписывается в интерьер кабинета.'
			}
		],
		sellerId: 'forge@local.ru',
		status: 'active'
	},
	{
		id: 7,
		name: 'Ручное мыло с травами',
		brand: "Мастерская 'Натуральное мыло'",
		price: 450,
		rating: 4.7,
		reviewsCount: 67,
		questionsCount: 15,
		color: 'зелёный с травами',
		type: 'Косметика ручной работы',
		material: 'натуральные компоненты',
		madeIn: 'Сочи',
		artisan: 'Наталья Травникова',
		description:
			'Натуральное мыло ручной работы с экстрактами трав. Без химических добавок. Вес 100 г.',
		releaseDate: '2024-03-18',
		popularity: 90,
		images: [
			'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1595429035839-c99c298ffdde?w=800&h=600&fit=crop'
		],
		reviews: [
			{
				id: 1,
				author: 'Светлана Ковалёва',
				date: '2024-03-20',
				rating: 5,
				text: 'Прекрасное мыло! Не сушит кожу, приятный натуральный аромат.'
			},
			{
				id: 2,
				author: 'Андрей Семёнов',
				date: '2024-03-19',
				rating: 4,
				text: 'Хорошее мыло, но хотелось бы больше вариантов ароматов.'
			}
		],
		sellerId: 'soap@local.ru',
		status: 'active'
	}
]

// Изначальные пользователи
export const initialUsers = [
	{
		email: 'buyer@mail.com',
		password: '654321',
		name: 'Иван Покупателев',
		type: 'buyer'
	},
	{
		email: 'seller@mail.com',
		password: '123456',
		name: 'Пётр Продавцов',
		type: 'seller'
	},
	{
		email: 'artisan1@local.ru',
		password: 'artisan123',
		name: 'Иван Петров',
		type: 'seller'
	},
	{
		email: 'woodmaster@local.ru',
		password: 'wood123',
		name: 'Сергей Иванов',
		type: 'seller'
	}
]

// Категории для формы продавца
export const categories = [
	'Керамика',
	'Деревянные изделия',
	'Текстиль',
	'Кожаные изделия',
	'Стекло',
	'Металл',
	'Ювелирные изделия',
	'Косметика ручной работы',
	'Мебель',
	'Сувениры'
]

// Бренды (мастерские) для формы
export const brands = [
	"Мастерская 'Гончарный круг'",
	"Студия 'Деревянное дело'",
	"Мастерская 'Теплые руки'",
	"Мастерская 'Кожаный двор'",
	"Студия 'Стеклянный сад'",
	"Кузница 'Огненный металл'",
	"Мастерская 'Натуральное мыло'",
	"Ателье 'Искусная игла'",
	"Студия 'Керамика и форма'",
	"Мастерская 'Дерево и краска'"
]

// Города производства
export const cities = [
	'Москва',
	'Санкт-Петербург',
	'Ярославль',
	'Вологда',
	'Казань',
	'Тула',
	'Сочи',
	'Екатеринбург',
	'Новосибирск',
	'Владивосток'
]
