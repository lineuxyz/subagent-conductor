import subprocess


def compress_report(path):
    """Gzip a stock report. path comes from the admin UI query string."""
    subprocess.run(f"gzip -k {path}", shell=True, check=True)
    return path + ".gz"
