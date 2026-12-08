# Check the links inside the site.
#
# Goes through every page of the built site (_site) and follows each link and
# each image, script or stylesheet path that stays inside the site. Fails if
# one points at a page or file that doesn't exist.
#
# Links to other websites are not checked here: they break for reasons outside
# our control, so a weekly report covers them instead (.github/workflows/links.yml).
#
#   ruby scripts/check-links.rb            (after `jekyll build --baseurl /fair-playbooks`)
#   ruby scripts/check-links.rb /fair-playbooks   (the base path, if different)

require 'cgi'

Encoding.default_external = Encoding::UTF_8

SITE = '_site'
BASE = (ARGV[0] || '/fair-playbooks').chomp('/')
abort "No built site in #{SITE} – did the build run?" unless Dir.exist?(SITE)

failures = []
warnings = []
pages = Dir["#{SITE}/**/*.html"]

# The ids on each page, so links to a section (page#section) can be checked too
ids = Hash.new do |h, file|
  h[file] = File.read(file).scan(/\sid=["']([^"']+)["']/).flatten
end

pages.each do |page|
  html = File.read(page)
  # Leave out what's inside code samples and scripts: it is text, not links.
  # (The <script src="..."> tag itself is kept, so its path is still checked.)
  html = html.gsub(%r{(<(script|pre|code)\b[^>]*>).*?(</\2>)}m, '\\1\\3')
  html.scan(/\s(href|src)=["']([^"']*)["']/).each do |_, raw|
    link = CGI.unescapeHTML(raw.strip)
    next if link.empty?
    next if link.match?(%r{\A([a-z][a-z0-9+.-]*:|//)}i) # other websites, mailto:, data: …
    next if link.include?('{{') || link.include?('{%')     # Liquid left in a template on purpose

    path, fragment = link.split('#', 2)
    path = path.split('?', 2).first.to_s
    where = page.delete_prefix("#{SITE}/")

    # Where the link leads, as a file in _site
    target =
      if path.empty?
        page                                         # "#section" on the same page
      elsif path.start_with?("#{BASE}/") || path == BASE
        File.join(SITE, path.delete_prefix(BASE))
      elsif path.start_with?('/')
        failures << "#{where}: #{link} starts with / but not #{BASE}/, so it breaks on GitHub Pages; use relative_url"
        next
      else
        File.expand_path(path, File.dirname(page))
      end
    target = File.join(target, 'index.html') if File.directory?(target)
    target += '.html' if !File.exist?(target) && File.exist?("#{target}.html")

    unless File.exist?(target)
      failures << "#{where}: #{link} leads nowhere"
      next
    end

    # A link to a section of a page: the section should exist (a warning, as
    # some sections are made by scripts when the page runs)
    next if fragment.nil? || fragment.empty? || fragment.start_with?('/')
    next unless target.end_with?('.html')
    warnings << "#{where}: #{link} – no section with id \"#{fragment}\"" unless ids[target].include?(CGI.unescape(fragment))
  end
end

warnings.uniq.each { |w| puts "  WARN #{w}" }
if failures.empty?
  puts "Checked the links on #{pages.size} pages: none broken."
else
  puts "#{failures.uniq.size} broken link(s):"
  failures.uniq.each { |f| puts "  FAIL #{f}" }
  exit 1
end
