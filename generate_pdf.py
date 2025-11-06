#!/usr/bin/env python3
"""
Generate PDF from HTML report using weasyprint
"""

try:
    from weasyprint import HTML, CSS
    import os

    def generate_pdf():
        # Get the current directory
        current_dir = os.path.dirname(os.path.abspath(__file__))
        html_file = os.path.join(current_dir, 'eco_report.html')
        pdf_file = os.path.join(current_dir, 'ECO_FROGS_Project_Report.pdf')

        # Check if HTML file exists
        if not os.path.exists(html_file):
            print(f"Error: HTML file not found at {html_file}")
            return False

        try:
            # Generate PDF from HTML
            HTML(filename=html_file).write_pdf(pdf_file)
            print(f"✅ PDF generated successfully: {pdf_file}")
            return True
        except Exception as e:
            print(f"❌ Error generating PDF: {e}")
            return False

    if __name__ == "__main__":
        generate_pdf()

except ImportError:
    print("WARNING: weasyprint not available. Trying alternative method...")

    # Alternative method using built-in libraries
    import os
    import webbrowser

    def generate_pdf_alternative():
        current_dir = os.path.dirname(os.path.abspath(__file__))
        html_file = os.path.join(current_dir, 'eco_report.html')

        if os.path.exists(html_file):
            print(f"HTML report created: {html_file}")
            print("To convert to PDF:")
            print("   1. Open the HTML file in your browser")
            print("   2. Press Ctrl+P (or Cmd+P on Mac)")
            print("   3. Choose 'Save as PDF' as the destination")
            print("   4. Save as 'ECO_FROGS_Project_Report.pdf'")

            # Try to open the HTML file in browser
            try:
                webbrowser.open(f'file://{html_file}')
                print("Opening HTML file in your default browser...")
            except:
                print(f"Please manually open: {html_file}")

            return True
        else:
            print("ERROR: HTML file not found!")
            return False

    if __name__ == "__main__":
        generate_pdf_alternative()