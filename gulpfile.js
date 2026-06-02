const Gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require ('gulp-uglify');
const obfuscate = require('gulp-obfuscate');
const imagemin = require('gulp-imagemin');

function comprimeImagens(){
    return Gulp.src('./source/images/*')
        .pipe(imagemin())
        .pipe(Gulp.dest('./build/images'));
}

function comprimeJavaScript(){
    return Gulp.src('./source/scripts/*.js')
        .pipe(uglify())
        .pipe(obfuscate())
        .pipe(Gulp.dest('./build/script'))
}

function compilaSass() {
    return Gulp.src('./source/styles/main.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({
            outputStyle: 'compressed'
        }))
        .pipe(sourcemaps.write('./maps'))
        .pipe(Gulp.dest('./build/styles'));
}

exports.default = function(){
    Gulp.watch('./source/styles/*.scss',{ignoreInitial: false}, Gulp.series(compilaSass));
    Gulp.watch('./source/scripts/*.js',{ignoreInitial: false}, Gulp.series(comprimeJavaScript));
    Gulp.watch('./source/images/*',{ignoreInitial: false}, Gulp.series(comprimeImagens));

}
