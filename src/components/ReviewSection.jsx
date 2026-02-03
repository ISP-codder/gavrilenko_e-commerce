import React from 'react'

function ReviewSection({ reviews }) {
	if (reviews.length === 0) {
		return (
			<div className='reviews-section'>
				<h3 className='reviews-title'>Отзывы покупателей</h3>
				<div className='no-reviews'>Пока нет отзывов. Будьте первым!</div>
			</div>
		)
	}

	return (
		<div className='reviews-section'>
			<h3 className='reviews-title'>Отзывы покупателей ({reviews.length})</h3>

			<div>
				{reviews.map(review => (
					<div key={review.id} className='review-card'>
						<div className='review-header'>
							<span className='review-author'>{review.author}</span>
							<span className='review-date'>{review.date}</span>
						</div>
						<div className='review-rating'>
							{'★'.repeat(review.rating)}
							{'☆'.repeat(5 - review.rating)}
						</div>
						<p className='review-text'>{review.text}</p>
					</div>
				))}
			</div>
		</div>
	)
}

export default ReviewSection
