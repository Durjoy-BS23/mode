import React from 'react'

export interface FAQItemProps {
  question: string
  answer: string
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
        {question}
      </h4>
      <p className="text-gray-600 dark:text-gray-300">{answer}</p>
    </div>
  )
}
