// frontend/src/components/recipe-detail/CommentSection.jsx

export default function CommentSection({ recipeId, initialComments = []}) {
    // Only display active comments
    const activeComments = initialComments.filter(c => c.active !== false);

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Chef's Whiteboard : {activeComments.length || 'No'} Posts.
            </h3>

            <div className="space-y-6">
                {activeComments.length > 0 ? (
                    activeComments.map(comment => {
                        const isEdited = new Date(comment.updated_on) - new Date(comment.created_on) > 1000;

                        return (
                            <div key={comment.id} className="flex space-x-4">
                                <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-bold text-sm text-brand-orange">
                                            {comment.author}
                                        </p>
                                    <span className="text-xs text-gray-400">
                                        {formatDate(comment.created_on)}
                                        {isEdited && <span className="ml-1 italic">(edited)</span>}
                                    </span>
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-300 mt-1">
                                        {comment.body}
                                    </p>
                                </div>
                            </div>                            
                        );
                    })
                ) : (
                    <p className="text-gray-500 italic">No comments yet. Be the first one to chime in!</p>
                )}
            </div>
        </div>
    );
}