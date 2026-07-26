'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { AlertCircle, RefreshCw } from 'lucide-react'

export default function AnalyticsError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error('Analytics page error:', error)
    }, [error])

    return (
        <div className="flex-1 p-8 pt-6">
            <Card className="max-w-md mx-auto mt-12 border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 shadow-sm">
                <CardHeader className="flex flex-col items-center text-center pb-2">
                    <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center mb-3">
                        <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                        Unable to load Analytics
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 dark:text-slate-400">
                        We encountered an error while retrieving analytics data. This may be due to a network interruption or temporary query issue.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center pt-4 pb-6">
                    <Button
                        onClick={reset}
                        className="gap-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                    >
                        <RefreshCw className="h-4 w-4" />
                        Try again
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
