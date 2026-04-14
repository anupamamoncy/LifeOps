namespace LifeOps.Application.Analysis.Services;

public interface ISentimentService
{
    string AnalyzeSentiment(string text);
}

public class LocalSentimentService : ISentimentService
{
    private readonly HashSet<string> _positiveWords = new(StringComparer.OrdinalIgnoreCase)
    {
        "happy", "great", "excellent", "good", "productive", "energized", "inspired", 
        "awesome", "success", "achieved", "learned", "won", "joy", "calm"
    };

    private readonly HashSet<string> _negativeWords = new(StringComparer.OrdinalIgnoreCase)
    {
        "tired", "bad", "sad", "fail", "stress", "slow", "exhausted", "lazy", "depressed",
        "worried", "anxious", "pain", "hard", "tough"
    };

    public string AnalyzeSentiment(string text)
    {
        if (string.IsNullOrWhiteSpace(text)) return "Neutral";

        var words = text.Split(new[] { ' ', '.', ',', '!', '?' }, StringSplitOptions.RemoveEmptyEntries);
        int score = 0;

        foreach (var word in words)
        {
            if (_positiveWords.Contains(word)) score++;
            else if (_negativeWords.Contains(word)) score--;
        }

        return score switch
        {
            > 0 => "Energetic",
            < 0 => "Exhausted",
            _ => "Neutral"
        };
    }
}
