use app::http::handlers::posts;
use app::models::Post;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_redirects_to_the_posts(app: Application) {
    app.get("/").await.assert_redirect_to("/posts");
}

#[laravel::test]
async fn the_index_lists_the_newest_posts_first(app: Application) -> laravel::Result<()> {
    let older = Post::factory().create().await?;
    let newer = Post::factory().create().await?;

    app.get(route!(posts::index)?)
        .await
        .assert_inertia()
        .component("Posts/Index")
        .has_count("posts.data", 2)
        .equals("posts.data.0.id", newer.id)
        .equals("posts.data.1.id", older.id);

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_viewed(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.get(route!(posts::show, &post)?)
        .await
        .assert_inertia()
        .component("Posts/Show")
        .equals("post.title", &post.title)
        .equals("post.body", &post.body);

    Ok(())
}

#[laravel::test]
async fn a_missing_post_is_not_found(app: Application) {
    app.get("/posts/999999").await.assert_not_found();
}

#[laravel::test]
async fn the_create_form_renders(app: Application) -> laravel::Result<()> {
    app.get(route!(posts::create)?)
        .await
        .assert_inertia()
        .component("Posts/Create");

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_published(app: Application) -> laravel::Result<()> {
    let response = app
        .post(route!(posts::store)?)
        .form([("title", "Hello, world"), ("body", "My first post.")])
        .await;

    let post = Post::query()
        .filter(Post::title.eq("Hello, world"))
        .first_or_fail()
        .await?;
    assert_eq!(post.body, "My first post.");
    response.assert_redirect_to(route!(posts::show, &post)?);

    Ok(())
}

#[laravel::test]
async fn a_post_needs_a_title_and_body(app: Application) -> laravel::Result<()> {
    app.post(route!(posts::store)?)
        .form([("title", ""), ("body", "")])
        .await
        .assert_invalid(&["title", "body"]);

    app.assert_database_empty("posts").await;

    Ok(())
}

#[laravel::test]
async fn a_title_cannot_exceed_255_characters(app: Application) -> laravel::Result<()> {
    let title = "a".repeat(256);

    app.post(route!(posts::store)?)
        .form([("title", title.as_str()), ("body", "Body")])
        .await
        .assert_invalid(&["title"])
        .assert_valid(&["body"]);

    Ok(())
}

#[laravel::test]
async fn the_edit_form_renders_with_the_post(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.get(route!(posts::edit, &post)?)
        .await
        .assert_inertia()
        .component("Posts/Edit")
        .equals("post.id", post.id);

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_updated(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.put(route!(posts::update, &post)?)
        .form([("title", "Updated title"), ("body", "Updated body.")])
        .await
        .assert_redirect_to(route!(posts::show, &post)?);

    let post = Post::find_or_fail(post.id).await?;
    assert_eq!(post.title, "Updated title");
    assert_eq!(post.body, "Updated body.");

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_deleted(app: Application) -> laravel::Result<()> {
    let post = Post::factory().create().await?;

    app.delete(route!(posts::destroy, &post)?)
        .await
        .assert_redirect_to(route!(posts::index)?);

    app.assert_model_missing(&post).await;

    Ok(())
}
