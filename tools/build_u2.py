"""Kept for old notes: builds every generated unit. Use python3 tools/build.py"""
import os,runpy
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)),'build.py'),run_name='__main__')
