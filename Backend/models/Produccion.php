<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "produccion".
 *
 * @property int $pelicula_id
 * @property int $compania_id
 *
 * @property Compania $compania
 * @property Pelicula $pelicula
 */
class Produccion extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'produccion';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['pelicula_id', 'compania_id'], 'required'],
            [['pelicula_id', 'compania_id'], 'integer'],
            [['pelicula_id', 'compania_id'], 'unique', 'targetAttribute' => ['pelicula_id', 'compania_id']],
            [['pelicula_id'], 'exist', 'skipOnError' => true, 'targetClass' => Pelicula::class, 'targetAttribute' => ['pelicula_id' => 'pelicula_id']],
            [['compania_id'], 'exist', 'skipOnError' => true, 'targetClass' => Compania::class, 'targetAttribute' => ['compania_id' => 'compania_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'pelicula_id' => 'Pelicula ID',
            'compania_id' => 'Compania ID',
        ];
    }

    /**
     * Gets query for [[Compania]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getCompania()
    {
        return $this->hasOne(Compania::class, ['compania_id' => 'compania_id']);
    }

    /**
     * Gets query for [[Pelicula]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPelicula()
    {
        return $this->hasOne(Pelicula::class, ['pelicula_id' => 'pelicula_id']);
    }
}
