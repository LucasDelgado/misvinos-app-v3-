import { useState, useEffect } from "react"
import { Wine } from "lucide-react"
import { TabsList, Tabs, TabsTrigger } from "../ui/tabs"
import { useApp } from "@/context/AppContext"

export const WineTab = () => {
    const { userPreferences, wineCategories, updateUserPreferences } = useApp()
    const [activeTab, setActiveTab] = useState(userPreferences.wineType)

    useEffect(() => {
        setActiveTab(userPreferences.wineType)
    }, [userPreferences.wineType])

    const handleTabChange = (value: string) => {
        setActiveTab(value)
        updateUserPreferences({
            ...userPreferences,
            wineType: value
        })
    }

    return (
        <>
            <div className="mb-6">
                <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2 shrink-0">
                        <Wine className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Vinos</h2>
                    </div>
                    <div className="w-full overflow-hidden">
                        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                            <div className="flex items-center">
                                <div className="w-full overflow-x-auto scrollbar-none lg:py-0 py-[3px]">
                                    <TabsList className="inline-flex min-w-max dark:bg-gray-800 p-1">
                                        {wineCategories.map((category) => (
                                            <div key={category.id} className="relative group">
                                                <TabsTrigger
                                                    value={category.id}
                                                    className="flex items-center space-x-2 px-3 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white transition-all duration-200"
                                                >
                                                    <div 
                                                        className="w-3 h-3 rounded-full"
                                                        style={{ 
                                                            backgroundColor: category.color,
                                                            opacity: 0.8
                                                        }}
                                                    ></div>
                                                    <span>{category.name}</span>
                                                </TabsTrigger>
                                            </div>
                                        ))}
                                        <TabsTrigger
                                            value="todos"
                                            className="flex items-center space-x-2 px-3 dark:text-gray-300 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white transition-all duration-200"
                                        >
                                            <span>Todos</span>
                                        </TabsTrigger>
                                    </TabsList>
                                </div>
                            </div>
                        </Tabs>
                    </div>
                </div>
            </div>
        </>
    )
}