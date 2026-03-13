
"use client";

import Link from 'next/link';
import { Leaf, LayoutDashboard, Store, Briefcase, Map, LogIn, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Mis Fincas', href: '/farms', icon: Map },
    { name: 'Comunidad', href: '/community', icon: Store },
    { name: 'Empleos', href: '/jobs', icon: Briefcase },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tight text-primary">AgroTech Hidalgo</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary font-semibold" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="hidden md:flex">
            <Link href="/login" className="flex items-center gap-2">
              <LogIn className="h-4 w-4" />
              Entrar
            </Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/login">Registrarse</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
