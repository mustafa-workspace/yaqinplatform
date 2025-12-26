"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, User, Lock, Palette, Type, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAccent } from "@/components/accent-provider";

export default function SettingsPage() {
    const { setTheme, theme } = useTheme();
    const { accent, setAccent } = useAccent();
    const [fontSize, setFontSize] = useState([16]);
    const [anonymousMode, setAnonymousMode] = useState(false);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">
                    Manage your account settings and preferences.
                </p>
            </div>

            <Tabs defaultValue="appearance" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="appearance" className="gap-2">
                        <Palette size={16} /> Appearance
                    </TabsTrigger>
                    <TabsTrigger value="profile" className="gap-2">
                        <User size={16} /> Profile & Privacy
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="appearance" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Theme Preferences</CardTitle>
                            <CardDescription>
                                Customize how Sanctuary looks on your device.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label>Color Mode</Label>
                                <div className="grid grid-cols-3 gap-4">
                                    <Button
                                        variant="outline"
                                        className={`h-24 flex flex-col gap-2 ${theme === 'light' ? 'border-primary bg-primary/10 text-primary-foreground' : ''}`}
                                        onClick={() => setTheme("light")}
                                    >
                                        <Sun size={24} />
                                        <span className="font-semibold">Dawn</span>
                                        <span className="text-xs text-muted-foreground">Light Mode</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className={`h-24 flex flex-col gap-2 ${theme === 'dark' ? 'border-primary bg-primary/10 text-primary' : ''}`}
                                        onClick={() => setTheme("dark")}
                                    >
                                        <Moon size={24} />
                                        <span className="font-semibold">Night Prayer</span>
                                        <span className="text-xs text-muted-foreground">Dark Mode</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className={`h-24 flex flex-col gap-2 ${theme === 'system' ? 'border-primary bg-primary/5' : ''}`}
                                        onClick={() => setTheme("system")}
                                    >
                                        <Monitor size={24} />
                                        <span className="font-semibold">System</span>
                                        <span className="text-xs text-muted-foreground">Auto-adjust</span>
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Label>Accent Color</Label>
                                <RadioGroup
                                    value={accent}
                                    onValueChange={(val) => setAccent(val as "teal" | "gold" | "blue")}
                                    className="grid grid-cols-3 gap-4"
                                >
                                    <div>
                                        <RadioGroupItem value="teal" id="teal" className="peer sr-only" />
                                        <Label
                                            htmlFor="teal"
                                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-teal-600 [&:has([data-state=checked])]:border-teal-600"
                                        >
                                            <div className="h-6 w-6 rounded-full bg-teal-600 mb-2" />
                                            Serene Teal
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="gold" id="gold" className="peer sr-only" />
                                        <Label
                                            htmlFor="gold"
                                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-amber-500 [&:has([data-state=checked])]:border-amber-500"
                                        >
                                            <div className="h-6 w-6 rounded-full bg-amber-500 mb-2" />
                                            Warm Gold
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="blue" id="blue" className="peer sr-only" />
                                        <Label
                                            htmlFor="blue"
                                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-blue-600 [&:has([data-state=checked])]:border-blue-600"
                                        >
                                            <div className="h-6 w-6 rounded-full bg-blue-600 mb-2" />
                                            Royal Blue
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="space-y-4 pt-4 border-t">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Reading Mode</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Adjust font size for articles and fatwas.
                                        </p>
                                    </div>
                                    <Type size={20} className="text-muted-foreground" />
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm">A</span>
                                    <Slider
                                        defaultValue={[16]}
                                        max={24}
                                        min={12}
                                        step={1}
                                        value={fontSize}
                                        onValueChange={setFontSize}
                                        className="flex-1"
                                    />
                                    <span className="text-xl">A</span>
                                </div>
                                <p className="text-xs text-muted-foreground text-center">
                                    Current size: {fontSize}px
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="profile" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Identity & Privacy</CardTitle>
                            <CardDescription>
                                Manage how you appear to others and your privacy settings.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
                                    <AvatarFallback>SJ</AvatarFallback>
                                </Avatar>
                                <Button variant="outline">Change Avatar</Button>
                            </div>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Display Name</Label>
                                        <Input id="name" defaultValue="Sarah Jenkins" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Role</Label>
                                        <Input id="role" defaultValue="Seeker" disabled />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="goal">Spiritual Goal</Label>
                                    <Select defaultValue="peace">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a goal" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="peace">Seeking Peace & Tranquility</SelectItem>
                                            <SelectItem value="knowledge">Building Islamic Knowledge</SelectItem>
                                            <SelectItem value="habit">Developing Daily Habits</SelectItem>
                                            <SelectItem value="community">Connecting with Community</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t">
                                <div className="flex items-center justify-between space-x-2">
                                    <div className="space-y-0.5">
                                        <Label className="text-base flex items-center gap-2">
                                            <Shield size={16} /> Anonymous Mode
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                            Hide your identity when asking sensitive questions to counselors.
                                        </p>
                                    </div>
                                    <Switch
                                        checked={anonymousMode}
                                        onCheckedChange={setAnonymousMode}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
