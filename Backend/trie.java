import java.io.Reader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import com.google.gson.Gson;
import com.google.gson.JsonObject;

public class trie 
{
    static class Node
    {
        Node[] children;
        boolean endOfWord;
        String meaning;

        public Node()
        {
            children = new Node[26];
            for (int i = 0; i < 26; i++)
            {
                children[i] = null;
            }   
            endOfWord = false;
        }
    }
    static Node root = new Node();

    public static void inseertTrie(String trieWord, String meaning)
    {
        Node curr = root;
        String lower = trieWord.toLowerCase();
        for (int i = 0; i < lower.length(); i++)
        {
            int index = lower.charAt(i) - 'a';
            if (curr.children[index] == null)
            {
                curr.children[index] = new Node();
            }
            curr = curr.children[index];
        }
        curr.endOfWord = true;
        curr.meaning = meaning;
    }

    public static boolean searchTrie(String key)
    {
        Node curr = root;
        String lower = key.toLowerCase();
        for (int i = 0; i < lower.length(); i++)
        {
            int index = lower.charAt(i) - 'a';
            if (curr.children[index] == null)
            {
                return false;
            }
            if (i == lower.length() - 1 && !curr.children[index].endOfWord)
            {
                return false;
            }
            curr = curr.children[index];  
        }
        return true;
    }

    public static List<String> suggestion(String word)
    {
        Node curr = root;
        List<String> result = new ArrayList<>();

        if (word == null || !word.matches("[a-zA-Z]+"))
        {
            return result;
        }

        String lower = word.toLowerCase();
        for (int i = 0; i < lower.length(); i++)
        {
            int index = lower.charAt(i) - 'a';
            if (curr.children[index] == null)
            {
                return result;
            }
            curr = curr.children[index];
        }
        findWords(curr, lower, result);

        return result;
    }

    public static void findWords(Node curr, String word, List<String> result)
    {
        if (result.size() >= 8)
        {
            return;
        }
        if (curr.endOfWord)
        {
            result.add(word);
        }

        for (int i = 0; i < 26; i++)
        {
            if (result.size() >= 8)
            {
                return;
            }

            if (curr.children[i] != null)
            {
                char letter = (char) (i + 'a');
                findWords(curr.children[i], word + letter, result);
            }
        }
    }

    public static void loadJson(String filePath) throws Exception
    {
        try (Reader reader = Files.newBufferedReader(Path.of(filePath)))
        {
            JsonObject dictionary = new Gson().fromJson(reader, JsonObject.class);

            int count = 0;

            for (String word : dictionary.keySet())
            {
                if (word.matches("[a-zA-Z]+"))
                {
                    String meaning = dictionary.get(word).getAsString();

                    inseertTrie(word, meaning);
                    count++;
                }
            }

            System.out.println("Loaded " + count + " words into Trie.");
        }
    }

    public static String getMeaning(String key) 
    {
        if (key == null || !key.matches("[a-zA-Z]+"))
        {
            return null;
        }
        Node curr = root;
        String lower = key.toLowerCase();
        for (int i = 0; i < lower.length(); i++)
        {
            int index = lower.charAt(i) - 'a';
            if (curr.children[index] == null)
            {
                return null;
            }
            curr = curr.children[index];
        }
        return curr.endOfWord ? curr.meaning : null;
    }

    public static void main(String[] args) throws Exception
    {
        loadJson("/Users/riteshjadhav/Projects/DSA-3_TRI_EXAM_PROJECT/Backend/data/dictionary.json");

        for (String entry : suggestion("na"))
        {
            System.out.println(entry);
        }
    }
}