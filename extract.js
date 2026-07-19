const fs = require('fs');
const content = fs.readFileSync('rendered.html', 'utf8');

// Let's find any text within appcompanion-root or similar tags
const appRootMatch = content.match(/<appcompanion-root>([\s\S]*?)<\/appcompanion-root>/);
if (appRootMatch) {
  console.log("=== APPCOMPANION ROOT INNER HTML ===");
  console.log(appRootMatch[1].substring(0, 5000));
} else {
  console.log("No appcompanion-root found");
}

// Let's print any text content that looks like our app content
const textContent = content.replace(/<script[\s\S]*?<\/script>/gi, '')
                           .replace(/<style[\s\S]*?<\/style>/gi, '')
                           .replace(/<[^>]+>/g, ' ')
                           .replace(/\s+/g, ' ')
                           .trim();
console.log("=== TEXT CONTENT ===");
console.log(textContent.substring(0, 2000));
