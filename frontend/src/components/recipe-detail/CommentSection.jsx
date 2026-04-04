// frontend/src/components/recipe-detail/CommentSection.jsx

export default function CommentSection({ recipeId, initialComments = []}) {
    return (
        <div className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Chef's discussion ({initialComments.length})
            </h3>

            <div className="space-y-6">
                {initialComments.length > 0 ? (
                    initialComments.map(comment => (
                        <div key={comment.id} className="flex space-x-4">
                            <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
                                <p className="font-bold text-sm text-brand-orange">{comment.user}</p>
                                <p className="text-gray-700 dark:text-gray-300 mt-1">{comment.text}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 italic">No comments yet. Be the first one to chime in!</p>
                )}
            </div>
        </div>
    );
}