import React, { useState } from 'react'

function PhotoGallery({ images }) {
	const [selectedImage, setSelectedImage] = useState(images[0])

	return (
		<div className='product-gallery'>
			<div style={{ marginBottom: '0.8rem' }}>
				<img
					src={selectedImage}
					alt='Main product'
					className='product-main-image'
				/>
			</div>

			<div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
				{images.map((img, index) => (
					<img
						key={index}
						src={img}
						alt={`Product ${index + 1}`}
						style={{
							width: '80px',
							height: '80px',
							objectFit: 'cover',
							cursor: 'pointer',
							border:
								img === selectedImage
									? '2px solid #000000'
									: '1px solid #e0e0e0'
						}}
						onClick={() => setSelectedImage(img)}
					/>
				))}
			</div>
		</div>
	)
}

export default PhotoGallery
