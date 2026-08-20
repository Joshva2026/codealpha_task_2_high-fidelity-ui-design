import os
import sys
from PIL import Image as PILImage
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor

# Page dimensions: A4 is 595.27 x 841.89 points
PAGE_WIDTH, PAGE_HEIGHT = A4

SCREENS = [
    {
        "num": "01",
        "title": "Welcome Screen",
        "file": "welcome.png.png",
        "features": [
            "Premium onboarding food hero banner",
            "Clear branding with QuickBite logo",
            "Strong call-to-action button hierarchy",
            "Get Started and Log in navigation hooks"
        ],
        "decisions": "Designed to make a striking first impression. The visual hero image sets an immediate appetizing context. High-contrast typography ('Delicious food, delivered fast.') draws the eye, while the primary orange button is visually dominant to guide the user into the flow."
    },
    {
        "num": "02",
        "title": "Location Screen",
        "file": "Location.png.png",
        "features": [
            "Animated location illustration card",
            "Simple delivery address input text box",
            "One-tap GPS current location button",
            "Reassuring primary continue CTA"
        ],
        "decisions": "Keeps the barrier to entry minimal. Displays a clear location illustration to explain the objective. Offers automated location detection via GPS alongside manual entry to reduce user typing effort and cognitive load."
    },
    {
        "num": "03",
        "title": "Home Screen",
        "file": "Home.png.png",
        "features": [
            "Dynamic header with active address selector",
            "Horizontal scrollable food categories list",
            "Popular restaurants card listing",
            "Persistent sticky bottom navigation bar"
        ],
        "decisions": "The central hub for discovery. Category chips are displayed with emojis for fast visual recognition. Restaurant cards show essential metadata (ratings, times, category) so users can scan and decide without entering details."
    },
    {
        "num": "04",
        "title": "Search Screen",
        "file": "Search.png.png",
        "features": [
            "Autofocus search input with left search icon",
            "Recent searches tag list to quickly resume",
            "Popular searches listing tags",
            "Dynamic real-time filtered results"
        ],
        "decisions": "Supports fast intent-based navigation. By providing recent and popular searches as clickable tags, it minimizes keyboard input. Results update in real-time, providing immediate visual feedback."
    },
    {
        "num": "05",
        "title": "Restaurant Details",
        "file": "Restaurant list.png.png",
        "features": [
            "Full-width cover restaurant header photo",
            "Back navigation and favorite heart toggle",
            "Popular items grid list layout",
            "Sticky floating View Cart notification bar"
        ],
        "decisions": "Establishes a strong visual anchor with the cover banner. Core restaurant stats (rating, delivery time) are highlighted. Food cards include clean item descriptions, pricing, and dynamic quantity selector states."
    },
    {
        "num": "06",
        "title": "Your Cart",
        "file": "cart.png.png",
        "features": [
            "List of items with quantity adjusters",
            "Itemized pricing and delivery fee breakdown",
            "Calculated grand total billing section",
            "Clear checkout entry button"
        ],
        "decisions": "Focuses on transaction clarity. Large quantity adjusters make correcting order details frictionless. The price summary highlights item totals, delivery charges, and final sums to avoid hidden cost surprises."
    },
    {
        "num": "07",
        "title": "Checkout Screen",
        "file": "Checkout.png.png",
        "features": [
            "Delivery address selector card with edit trigger",
            "Payment method radio choices (COD, UPI, Card)",
            "Order summary pricing card",
            "Primary Place Order button"
        ],
        "decisions": "Minimizes cart abandonment by organizing checkout fields into scannable cards. Payment methods are presented as large selectable options. The main Place Order button states the final price."
    },
    {
        "num": "08",
        "title": "Order Confirmation",
        "file": "Order Confirmation.png.png",
        "features": [
            "Success green icon with pulse visual",
            "Clear confirmation message details",
            "Calculated delivery estimates and Order ID",
            "Direct Track Order primary button"
        ],
        "decisions": "Provides positive post-purchase reinforcement using the success green color scheme. Prominently displays the Order ID and delivery estimates to manage expectations, and provides immediate tracking."
    },
    {
        "num": "09",
        "title": "Order Tracking",
        "file": "Order tracking.png.png",
        "features": [
            "Dynamic vector road map with animated rider pin",
            "Progress bar showing delivery journey scale",
            "Detailed delivery milestone vertical stepper",
            "Rahul delivery partner contact call button"
        ],
        "decisions": "Reduces post-order anxiety through real-time tracking. The custom SVG map shows the rider moving. A vertical milestone stepper visualizes completed, active, and upcoming stages clearly."
    },
    {
        "num": "10",
        "title": "Profile Screen",
        "file": "Profile.png.png",
        "features": [
            "User avatar card with email registration",
            "Detailed menu list items with right chevrons",
            "Highlight styled Logout option",
            "Persistent bottom navigation bar link"
        ],
        "decisions": "Organizes secondary actions into a clean list layout. High-contrast labels and icons improve scanning. The logout action is colored in red warning tones to prevent accidental selections."
    }
]

COLOR_SYSTEM = [
    {"name": "Primary Orange", "hex": "#FF6B35", "use": "CTAs, active icons, status highlights"},
    {"name": "Primary Dark", "hex": "#E85A2A", "use": "Button hover & press states"},
    {"name": "Secondary Accent", "hex": "#22C55E", "use": "Ratings, positive indicators"},
    {"name": "App Background", "hex": "#FFFDF9", "use": "Warm cream background text backing"},
    {"name": "App Surface", "hex": "#FFFFFF", "use": "Cards, sheets, dialog containers"},
    {"name": "Primary Text", "hex": "#171717", "use": "Titles, primary descriptions, prices"},
    {"name": "Secondary Text", "hex": "#6B7280", "use": "Sub-labels, details, grey info text"},
    {"name": "Success Green", "hex": "#16A34A", "use": "Successful orders, tick statuses"}
]

def draw_multiline_text(c, text, x, y, max_width, line_height, font_name="Helvetica", font_size=10):
    c.setFont(font_name, font_size)
    words = text.split()
    lines = []
    current_line = []
    
    for word in words:
        current_line.append(word)
        line_str = " ".join(current_line)
        if c.stringWidth(line_str, font_name, font_size) > max_width:
            current_line.pop()
            lines.append(" ".join(current_line))
            current_line = [word]
    if current_line:
        lines.append(" ".join(current_line))
        
    curr_y = y
    for line in lines:
        c.drawString(x, curr_y, line)
        curr_y -= line_height
    return curr_y

def draw_header_footer(c, page_num, total_pages):
    c.setStrokeColor(HexColor("#E5E7EB"))
    c.setLineWidth(0.5)
    
    # Header
    c.setFont("Helvetica", 8)
    c.setFillColor(HexColor("#6B7280"))
    c.drawString(54, 805, "QuickBite Mobile Food Delivery App — High-Fidelity UI Portfolio")
    c.line(54, 797, PAGE_WIDTH - 54, 797)
    
    # Footer
    c.line(54, 52, PAGE_WIDTH - 54, 52)
    c.drawString(54, 38, "CodeAlpha UI/UX Design Internship — Task 2")
    c.drawRightString(PAGE_WIDTH - 54, 38, f"Page {page_num} of {total_pages}")

def build_portfolio(output_path, images_dir):
    print(f"Initializing PDF generation at: {output_path}")
    c = canvas.Canvas(output_path, pagesize=A4)
    total_pages = 12 # Cover + Design System + 10 screens
    
    # ==========================================
    # PAGE 1: COVER PAGE
    # ==========================================
    print("Generating Page 1: Cover Page...")
    # Dark slate background
    c.setFillColor(HexColor("#0f172a"))
    c.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, fill=True, stroke=False)
    
    # Orange design accent bar
    c.setFillColor(HexColor("#FF6B35"))
    c.rect(40, 100, 8, PAGE_HEIGHT - 200, fill=True, stroke=False)
    
    # Text content
    c.setFont("Helvetica-Bold", 46)
    c.setFillColor(HexColor("#FF6B35"))
    c.drawString(74, 510, "QuickBite")
    
    c.setFont("Helvetica-Bold", 26)
    c.setFillColor(HexColor("#FFFFFF"))
    c.drawString(74, 465, "Food Delivery Mobile App")
    
    c.setFont("Helvetica", 14)
    c.setFillColor(HexColor("#94a3b8"))
    c.drawString(74, 425, "CodeAlpha Task 2 — High-Fidelity UI/UX Design Portfolio")
    
    # Meta details
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(HexColor("#FF6B35"))
    c.drawString(74, 250, "INTERNSHIP SUMMARY")
    
    c.setFont("Helvetica", 10)
    c.setFillColor(HexColor("#e2e8f0"))
    y_offset = 230
    meta_info = [
        "Company: CodeAlpha UI/UX Design Internship",
        "Project Task: Task 2 — High-Fidelity UI Design Conversion",
        "Methodology: High-Fidelity visual layout from Task 1 wireframe flows",
        "Stack Utilized: React, Vite, CSS, JavaScript, HTML5 SVG, Vector Assets"
    ]
    for info in meta_info:
        c.drawString(74, y_offset, info)
        y_offset -= 18
        
    c.showPage()
    
    # ==========================================
    # PAGE 2: DESIGN SYSTEM
    # ==========================================
    print("Generating Page 2: Design System Page...")
    # Warm cream background
    c.setFillColor(HexColor("#FFFDF9"))
    c.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, fill=True, stroke=False)
    
    draw_header_footer(c, 2, total_pages)
    
    # Page Title
    c.setFont("Helvetica-Bold", 22)
    c.setFillColor(HexColor("#171717"))
    c.drawString(54, 745, "Design System Overview")
    
    # Color system grid
    c.setFont("Helvetica-Bold", 13)
    c.setFillColor(HexColor("#FF6B35"))
    c.drawString(54, 705, "COLOR SYSTEM")
    
    c.setLineWidth(0.5)
    c.setStrokeColor(HexColor("#E5E7EB"))
    
    # Render swatches in 2 columns
    start_x = 54
    start_y = 675
    box_w = 44
    box_h = 32
    
    for i, color in enumerate(COLOR_SYSTEM):
        col = i % 2
        row = i // 2
        
        x = start_x + (col * 248)
        y = start_y - (row * 48)
        
        # Color Box
        c.setFillColor(HexColor(color["hex"]))
        c.rect(x, y, box_w, box_h, fill=True, stroke=True)
        
        # Color label
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(HexColor("#171717"))
        c.drawString(x + box_w + 10, y + 20, color["name"])
        
        # Hex & Use
        c.setFont("Helvetica", 8)
        c.setFillColor(HexColor("#6B7280"))
        c.drawString(x + box_w + 10, y + 8, f"{color['hex']}  |  {color['use']}")
        
    # Typography hierarchy
    c.setFont("Helvetica-Bold", 13)
    c.setFillColor(HexColor("#FF6B35"))
    c.drawString(54, 455, "TYPOGRAPHY HIERARCHY (INTER)")
    
    typo = [
        ("Display Headline", "32px / Bold", "Delicious food, delivered fast."),
        ("Screen Title (H1)", "26px / Bold", "Where should we deliver?"),
        ("Section Heading (H2)", "22px / Bold", "Popular Near You"),
        ("Sub-Heading (H3)", "18px / Semi Bold", "Pizza House Menu"),
        ("Body / Text Regular", "15–16px / Regular", "Pizza Margherita - ₹249"),
        ("Small Labels", "12–13px / Regular", "Estimated delivery: 25-30 min")
    ]
    
    typo_y = 425
    for title, rule, sample in typo:
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(HexColor("#171717"))
        c.drawString(54, typo_y, title)
        
        c.setFont("Helvetica", 9)
        c.setFillColor(HexColor("#FF6B35"))
        c.drawString(170, typo_y, rule)
        
        c.setFont("Helvetica", 9)
        c.setFillColor(HexColor("#6B7280"))
        c.drawString(270, typo_y, f'"{sample}"')
        
        typo_y -= 22
        
    # Spacing and layout
    c.setFont("Helvetica-Bold", 13)
    c.setFillColor(HexColor("#FF6B35"))
    c.drawString(54, 295, "DESIGN CONSTANTS & SPACING")
    
    constants = [
        ("8px Spacing System", "Standardized increments of 8px (8, 16, 24, 32, 48) for margins, padding, and alignments."),
        ("Component Radius", "Rounded boundaries: 12px for small cards, 16px for large cards, and 24px for detail sheets."),
        ("Accessible Targets", "Button touch bounds kept at minimum 48px height to align with target guidelines."),
        ("Shadows & Borders", "Subtle 1px borders (#E5E7EB) and soft dropshadows (#FF6B35 active glares) for visual depth.")
    ]
    
    const_y = 265
    for title, desc in constants:
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(HexColor("#171717"))
        c.drawString(54, const_y, title)
        
        draw_multiline_text(c, desc, 170, const_y, 370, 12, "Helvetica", 9)
        const_y -= 38
        
    c.showPage()
    
    # ==========================================
    # PAGES 3-12: 10 SCREENS
    # ==========================================
    for index, screen in enumerate(SCREENS):
        page_num = index + 3
        print(f"Generating Page {page_num}: Screen {screen['num']} - {screen['title']}...")
        
        # Warm cream background
        c.setFillColor(HexColor("#FFFDF9"))
        c.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, fill=True, stroke=False)
        
        draw_header_footer(c, page_num, total_pages)
        
        # Left Panel content positioning
        x_text = 54
        y_text = 735
        
        # Screen number badge
        c.setFillColor(HexColor("#FF6B35"))
        c.rect(x_text, y_text, 24, 18, fill=True, stroke=False)
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(HexColor("#FFFFFF"))
        c.drawCentredString(x_text + 12, y_text + 5, screen["num"])
        
        # Screen Title
        c.setFont("Helvetica-Bold", 18)
        c.setFillColor(HexColor("#171717"))
        c.drawString(x_text + 34, y_text + 2, screen["title"])
        
        # Description header
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(HexColor("#FF6B35"))
        c.drawString(x_text, y_text - 32, "UI/UX DESIGN DECISIONS")
        
        # Description text
        curr_y = draw_multiline_text(
            c, 
            screen["decisions"], 
            x_text, 
            y_text - 48, 
            226, # Width for left column
            14, 
            "Helvetica", 
            9.5
        )
        
        # Key features list header
        curr_y -= 24
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(HexColor("#FF6B35"))
        c.drawString(x_text, curr_y, "KEY FEATURES")
        
        # Bullet points
        curr_y -= 16
        for feat in screen["features"]:
            # Small circle bullet
            c.setFillColor(HexColor("#FF6B35"))
            c.circle(x_text + 4, curr_y + 3, 2, fill=True, stroke=False)
            
            # Bullet text
            curr_y = draw_multiline_text(
                c, 
                feat, 
                x_text + 14, 
                curr_y, 
                212, 
                12, 
                "Helvetica", 
                9
            )
            curr_y -= 6
            
        # Right Panel: Screenshot in device mockup
        # Dimensions matching 390x844 aspect ratio
        img_w = 230
        img_h = 498
        img_x = 310
        img_y = 150
        
        # Soft shadow behind phone
        c.setFillColor(HexColor("#e2e8f0"))
        c.rect(img_x + 3, img_y - 3, img_w, img_h, fill=True, stroke=False)
        
        # Screen Image drawing
        img_path = os.path.join(images_dir, screen["file"])
        if os.path.exists(img_path):
            try:
                c.drawImage(img_path, img_x, img_y, width=img_w, height=img_h)
            except Exception as e:
                print(f"Error loading image {screen['file']}: {e}")
                # Fallback box
                c.setFillColor(HexColor("#E5E7EB"))
                c.rect(img_x, img_y, img_w, img_h, fill=True, stroke=True)
                c.setFont("Helvetica", 10)
                c.setFillColor(HexColor("#6B7280"))
                c.drawCentredString(img_x + img_w/2, img_y + img_h/2, "Image Load Error")
        else:
            print(f"Warning: Screenshot file not found: {img_path}")
            # Placeholder box
            c.setFillColor(HexColor("#F3F4F6"))
            c.rect(img_x, img_y, img_w, img_h, fill=True, stroke=True)
            c.setFont("Helvetica", 10)
            c.setFillColor(HexColor("#9CA3AF"))
            c.drawCentredString(img_x + img_w/2, img_y + img_h/2, f"Missing: {screen['file']}")
            
        # Smartphone Frame Bezel Outline
        c.setStrokeColor(HexColor("#0f172a"))
        c.setLineWidth(4)
        c.roundRect(img_x - 4, img_y - 4, img_w + 8, img_h + 8, 20, fill=False, stroke=True)
        
        # Fine metallic chamfer inner line
        c.setStrokeColor(HexColor("#94a3b8"))
        c.setLineWidth(0.75)
        c.roundRect(img_x - 1, img_y - 1, img_w + 2, img_h + 2, 17, fill=False, stroke=True)
        
        # Top Dynamic Island Cutout Mockup on the page
        c.setFillColor(HexColor("#000000"))
        notch_w = 64
        notch_h = 16
        notch_x = img_x + (img_w - notch_w)/2
        notch_y = img_y + img_h - 22
        c.roundRect(notch_x, notch_y, notch_w, notch_h, 8, fill=True, stroke=False)
        
        # Camera Lens element
        c.setFillColor(HexColor("#0e1320"))
        c.circle(notch_x + 12, notch_y + 8, 2.5, fill=True, stroke=False)
        c.setFillColor(HexColor("#00f0ff")) # glare node
        c.circle(notch_x + 12.5, notch_y + 8.5, 0.75, fill=True, stroke=False)
        
        # Speaker slot
        c.setFillColor(HexColor("#111827"))
        c.roundRect(notch_x + 24, notch_y + 11, 24, 2, 1, fill=True, stroke=False)
        
        c.showPage()
        
    c.save()
    print("PDF generation completed successfully!")

if __name__ == "__main__":
    output_pdf = "CodeAlpha_Task_2_QuickBite_High_Fidelity_UI.pdf"
    images_folder = "images"
    
    if len(sys.argv) > 1:
        output_pdf = sys.argv[1]
    if len(sys.argv) > 2:
        images_folder = sys.argv[2]
        
    build_portfolio(output_pdf, images_folder)
