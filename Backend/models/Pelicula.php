<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "pelicula".
 *
 * @property int $pelicula_id
 * @property string $titulo
 * @property string $estreno
 * @property int $genero_id
 * @property int $director_id
 * @property string $resumen
 * @property float $recaudacion
 */
class Pelicula extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'pelicula';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['titulo', 'estreno', 'genero_id', 'director_id', 'resumen', 'recaudacion'], 'required'],
            [['estreno'], 'safe'],
            [['genero_id', 'director_id'], 'integer'],
            [['resumen'], 'string'],
            [['recaudacion'], 'number'],
            [['titulo'], 'string', 'max' => 70],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'pelicula_id' => 'Pelicula ID',
            'titulo' => 'Titulo',
            'estreno' => 'Estreno',
            'genero_id' => 'Genero ID',
            'director_id' => 'Director ID',
            'resumen' => 'Resumen',
            'recaudacion' => 'Recaudacion',
        ];
    }

    public function extraFields()
    {
        return [
            'plataformas' => function($model){
                return $model->;
            }
        ];
    }
}
