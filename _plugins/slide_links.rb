# Links in front-matter text.
#
# Slide lines, prompts, tips, credits and other short fields in a module's
# front matter are plain strings, not Markdown. This filter turns
# [text](https://address) in them into a real link, so the live slides and
# the module page show it. assets/js/decks.js does the same for the
# PowerPoint and Word downloads.
module FairPlaybook
  module SlideLinks
    LINK = /\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/

    def slide_links(input)
      return input unless input.is_a?(String) && input.include?("](")
      input.gsub(LINK) { %(<a href="#{Regexp.last_match(2)}">#{Regexp.last_match(1)}</a>) }
    end
  end
end

Liquid::Template.register_filter(FairPlaybook::SlideLinks)
