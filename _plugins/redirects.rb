# Builds a small redirect page for every old URL listed in _data/redirects.yml
# (new URL => list of old URLs), so links from the previous site keep working.
class RedirectGenerator < Jekyll::Generator
  safe true

  def generate(site)
    (site.data["redirects"] || {}).each do |target, sources|
      sources.each do |source|
        page = Jekyll::PageWithoutAFile.new(site, site.source, source.delete_prefix("/"), "index.html")
        page.data.merge!("layout" => "redirect", "target" => target, "sitemap" => false)
        site.pages << page
      end
    end
  end
end
