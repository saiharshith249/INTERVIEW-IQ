import re

FILLER_WORDS = [
    r'\bum\b', r'\buh\b', r'\bah\b', r'\blike\b', r'\byou know\b', 
    r'\bactually\b', r'\bbasically\b', r'\bi mean\b', r'\bso yeah\b'
]

class SpeechService:
    @staticmethod
    def analyze_speech(
        transcript: str, 
        audio_duration_seconds: float = 0.0,
        is_audio_source: bool = False
    ) -> dict:
        clean_text = transcript.strip()
        words = re.findall(r'\b[a-zA-Z0-9\'-]+\b', clean_text.lower())
        word_count = len(words)

        # Detect filler words
        filler_counts = {}
        total_fillers = 0
        for filler_pattern in FILLER_WORDS:
            matches = re.findall(filler_pattern, clean_text.lower())
            if matches:
                name = filler_pattern.replace(r'\b', '')
                filler_counts[name] = len(matches)
                total_fillers += len(matches)

        # Estimate duration if actual audio duration not provided
        measured_duration = audio_duration_seconds
        duration_estimated = False
        if measured_duration <= 0.5:
            # Average human speaking rate is ~130 WPM
            measured_duration = round((word_count / 130.0) * 60.0, 1)
            duration_estimated = True

        # Words Per Minute
        if measured_duration > 0:
            wpm = round((word_count / (measured_duration / 60.0)), 1)
        else:
            wpm = 0.0

        # Fluency calculation: Ideal speaking range is 120-160 WPM with low filler frequency
        filler_penalty = min(35.0, (total_fillers / max(1, word_count)) * 200.0)
        pacing_penalty = 0.0
        if wpm < 100:
            pacing_penalty = (100 - wpm) * 0.4
        elif wpm > 175:
            pacing_penalty = (wpm - 175) * 0.4

        fluency_score = round(max(35.0, min(98.0, 95.0 - filler_penalty - pacing_penalty)), 1)

        # Pause and articulation analysis
        pause_analysis = {
            "estimated_pauses": max(0, int(measured_duration / 8) - int(word_count / 25)),
            "pacing_evaluation": "Optimal" if 120 <= wpm <= 160 else ("Slow / Deliberate" if wpm < 120 else "Fast / Rushed")
        }

        provenance_notes = [
            "Speaking rate (WPM) calculated from word tokens over " + ("recorded audio duration" if not duration_estimated else "estimated delivery duration"),
            "Filler words identified via NLP token matching",
            "Fluency score reflects pacing balance and filler frequency"
        ]

        return {
            "word_count": word_count,
            "duration_seconds": measured_duration,
            "is_duration_estimated": duration_estimated,
            "words_per_minute": wpm,
            "filler_word_count": total_fillers,
            "filler_breakdown": filler_counts,
            "fluency_score": fluency_score,
            "pause_analysis": pause_analysis,
            "provenance_notes": provenance_notes
        }

speech_service = SpeechService()
