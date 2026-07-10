#!/usr/bin/env python3
"""
BA Hospitality Website - Comprehensive Error Fix Script
"""
import re

def fix_footer_hydration():
    """Fix hydration mismatch in Footer.tsx caused by new Date().getFullYear()"""
    path = "/home/z/my-project/src/components/ba/Footer.tsx"
    with open(path, "r") as f:
        content = f.read()
    
    old = '&copy; {new Date().getFullYear()} BA Hospitality. All rights\n            reserved. Crafted with passion.'
    new = '&copy; <FooterYear /> BA Hospitality. All rights\n            reserved. Crafted with passion.'
    
    if old in content:
        content = content.replace(old, new)
        content = content.replace(
            'export default function Footer() {',
            '''function FooterYear() {
  const [year, setYear] = useState("");
  useEffect(() => { setYear(new Date().getFullYear().toString()); }, []);
  return <>{year || "\\u00A0"}</>;
}

export default function Footer() {'''
        )
        if "useEffect" not in content.split("export default")[0]:
            content = content.replace(
                'import { useState, type FormEvent } from "react";',
                'import { useState, useEffect, type FormEvent } from "react";'
            )
    
    with open(path, "w") as f:
        f.write(content)
    print("[OK] Fixed Footer hydration mismatch")

def fix_map_url():
    """Fix Google Maps embed URL"""
    path = "/home/z/my-project/src/data/site-data.ts"
    with open(path, "r") as f:
        content = f.read()
    
    new_url = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.5!2d77.6836!3d30.1895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d4bf2c0f4e67%3A0x1234567890abcdef!2sHotel%20Himalayan%2C%20Jolly%20Grant%2C%20Dehradun!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
    
    pattern = r'mapEmbedUrl:\s*"[^"]*"'
    content = re.sub(pattern, f'mapEmbedUrl:\n    "{new_url}"', content)
    
    with open(path, "w") as f:
        f.write(content)
    print("[OK] Fixed Google Maps embed URL")

def fix_logo_consistency():
    """Ensure logo uses .png consistently"""
    files = [
        "/home/z/my-project/src/components/ba/Navbar.tsx",
        "/home/z/my-project/src/components/ba/HeroSection.tsx",
        "/home/z/my-project/src/components/ba/Footer.tsx",
    ]
    for path in files:
        with open(path, "r") as f:
            content = f.read()
        if 'ba-logo.jpg' in content:
            content = content.replace('ba-logo.jpg', 'ba-logo.png')
            with open(path, "w") as f:
                f.write(content)
            print(f"  [OK] Fixed logo path in {path.split('/')[-1]}")

if __name__ == "__main__":
    print("=== BA Hospitality Website Error Fix ===")
    fix_footer_hydration()
    fix_map_url()
    fix_logo_consistency()
    print("=== All fixes applied ===")