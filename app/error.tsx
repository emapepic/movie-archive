'use client'

import PageMessage from '@/components/PageMessage'

export default function Error({error, reset}: {error: Error, reset: () => void}) {
    return (
        <PageMessage title="An error occurred!" text={error.message}>
            <button onClick={reset} className="btn btn-primary">Try again</button>
        </PageMessage>
    )
}
