# Links in front-matter text.
#
# Slide lines, prompts, tips, credits and other short fields in a module's
# front matter are plain strings, not Markdown. This filter turns
# [text](https://address) in them into a real link, so the live slides and
# the module page show it. assets/js/decks.js does the same for the
# PowerPoint and Word downloads.
module FairPlaybook
  module SlideLinks
    # The address may contain one pair of brackets, as DOIs often do:
    # https://doi.org/10.1016/S0140-6736(15)01316-1
    # assets/js/decks.js uses the same pattern; keep the two in step.
    LINK = /\[([^\]\n]+)\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/

    def slide_links(input)
      return input unless input.is_a?(String) && input.include?("](")
      input.gsub(LINK) { %(<a href="#{Regexp.last_match(2)}">#{Regexp.last_match(1)}</a>) }
    end
  end
end

Liquid::Template.register_filter(FairPlaybook::SlideLinks)
