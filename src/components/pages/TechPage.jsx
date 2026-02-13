import React from 'react'
import Mininav from '../Next_Page/Mininav'
import Sidebar1 from '../Next_Page/Sidebar'
import ProductGrid from '../ProductGrid'
import FilterTags from '../FilterTags'

const TechPage = () => {
  return (
    <div>
        <div className='flex gap-6 items-start'>
            <Sidebar1/>

            <div>
                <Mininav/>
                <FilterTags/>
                <ProductGrid/>

            </div>
            


        </div>
    </div>
  )
}

export default TechPage