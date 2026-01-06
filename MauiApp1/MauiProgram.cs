using Microsoft.Extensions.Logging;
using MauiApp1.Services;

namespace MauiApp1
{
    public static class MauiProgram
    {
        public static MauiApp CreateMauiApp()
        {
            var builder = MauiApp.CreateBuilder();
            builder
                .UseMauiApp<App>()
                .ConfigureFonts(fonts =>
                {
                    fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
                });

            builder.Services.AddMauiBlazorWebView();

            // Register services
            builder.Services.AddSingleton<UserService>();
            builder.Services.AddSingleton<AuthenticationService>();
            builder.Services.AddSingleton<MoodCategoryService>();
            builder.Services.AddSingleton<MoodService>();
            builder.Services.AddSingleton<TagService>();
            builder.Services.AddSingleton<JournalService>();
            builder.Services.AddSingleton<JournalMoodService>();
            builder.Services.AddSingleton<JournalTagService>();

#if DEBUG
    		builder.Services.AddBlazorWebViewDeveloperTools();
    		builder.Logging.AddDebug();
#endif

            return builder.Build();
        }
    }
}
