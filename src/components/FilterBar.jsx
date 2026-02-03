import React from 'react'

function FilterBar({ filters, onFilterChange, onClearFilters }) {
	const categories = [
		'Все категории',
		'Керамика',
		'Деревянные изделия',
		'Текстиль',
		'Кожаные изделия',
		'Стекло',
		'Металл',
		'Косметика ручной работы'
	]

	const materials = [
		'Все материалы',
		'керамика',
		'дерево',
		'металл',
		'текстиль',
		'кожа',
		'стекло',
		'натуральные компоненты'
	]

	const sortOptions = [
		{ value: 'popularity', label: 'По популярности' },
		{ value: 'price_asc', label: 'Цена: по возрастанию' },
		{ value: 'price_desc', label: 'Цена: по убыванию' },
		{ value: 'date_desc', label: 'Сначала новые' },
		{ value: 'rating_desc', label: 'По рейтингу' }
	]

	return (
		<div className='filter-bar'>
			<div className='filter-grid'>
				<div className='filter-group'>
					<label className='filter-label'>Категория</label>
					<select
						className='filter-select'
						value={filters.category}
						onChange={e => onFilterChange('category', e.target.value)}>
						{categories.map(category => (
							<option
								key={category}
								value={category === 'Все категории' ? '' : category}>
								{category}
							</option>
						))}
					</select>
				</div>

				<div className='filter-group'>
					<label className='filter-label'>Материал</label>
					<select
						className='filter-select'
						value={filters.material}
						onChange={e => onFilterChange('material', e.target.value)}>
						{materials.map(material => (
							<option
								key={material}
								value={material === 'Все материалы' ? '' : material}>
								{material}
							</option>
						))}
					</select>
				</div>

				<div className='filter-group'>
					<label className='filter-label'>Сортировка</label>
					<select
						className='filter-select'
						value={filters.sortBy}
						onChange={e => onFilterChange('sortBy', e.target.value)}>
						{sortOptions.map(option => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</div>

				<div className='filter-group'>
					<label className='filter-label'>Цена от</label>
					<input
						type='number'
						className='form-input'
						placeholder='Мин'
						value={filters.minPrice || ''}
						onChange={e => onFilterChange('minPrice', e.target.value)}
						min='0'
					/>
				</div>

				<div className='filter-group'>
					<label className='filter-label'>Цена до</label>
					<input
						type='number'
						className='form-input'
						placeholder='Макс'
						value={filters.maxPrice || ''}
						onChange={e => onFilterChange('maxPrice', e.target.value)}
						min='0'
					/>
				</div>

				<div className='filter-group'>
					<label className='filter-label'>Действия</label>
					<button
						className='clear-filters'
						onClick={onClearFilters}
						style={{ padding: '0.7rem' }}>
						Сбросить фильтры
					</button>
				</div>
			</div>
		</div>
	)
}

export default FilterBar
