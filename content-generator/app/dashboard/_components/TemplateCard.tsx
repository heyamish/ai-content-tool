import React from 'react'
import { TEMPLATE } from './TemplateListSection'
import Image from 'next/image'
function TemplateCard(item: TEMPLATE) {
    return (
        <div>
            <Image src={item.icon} alt='icon' width={50} height={50} />

        </div>
    )
}

export default TemplateCard