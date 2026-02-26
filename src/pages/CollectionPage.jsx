import React from 'react'
import { useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'

const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)
  return (
  <div className="min-h-screen bg-gray-950 px-6 md:px-12 py-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {collection.map((item) => (
        <CollectionCard key={item.id} item={item} />
      ))}
    </div>
  </div>
);
}

export default CollectionPage
